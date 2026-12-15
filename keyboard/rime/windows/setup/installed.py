"""Smoke-test the deployed standard schemas on a clean disposable Windows runner."""
import os
from pathlib import Path
import subprocess
import sys
import time

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from official import DLLS, digest


def check():
    if (sys.platform != "win32" or os.environ.get("GITHUB_ACTIONS") != "true" or
            os.environ.get("RUNNER_ENVIRONMENT") != "github-hosted"):
        raise SystemExit("Requires a fresh GitHub-hosted Windows VM")
    subprocess.run([Path("Check.exe").resolve(), "--windows-ci"], timeout=240, check=True)
    root, profile = map(Path, Path("installed.txt").read_text(encoding="utf8").splitlines())
    if digest(root / "rime.dll") != DLLS["weasel"]:
        raise ValueError("Unexpected installed engine")
    if profile != Path(os.environ["APPDATA"]) / "Rime":
        raise ValueError("Expected an isolated fresh default user profile")
    # Only the disposable VM created above has the user's scheme preference
    # set by this test. Do not put any of this in the shipping installer.
    server = root / "WeaselServer.exe"
    client = root / "weaselx64.ime"
    settings = profile / "user.yaml"
    original = settings.read_bytes() if settings.exists() else None

    def stop():
        subprocess.run([server, "/quit"], cwd=root, timeout=20, check=True)
        for _ in range(60):
            jobs = subprocess.check_output(["tasklist", "/FI", "IMAGENAME eq WeaselServer.exe"])
            if b"weaselserver.exe" not in jobs.lower():
                return
            time.sleep(.25)
        raise TimeoutError("Server did not exit")

    schemes = ["bizic", "bizic_spell", "bizic_ipa"]
    if sys.argv[1:] == ["--custom-ipa"]:
        schemes.extend(["bizic_ye", "bizic_ye_spell", "bizic_phone", "bizic_phone_spell"])
    elif sys.argv[1:]:
        raise ValueError("Unknown profile")
    stop()
    try:
        for scheme in schemes:
            settings.write_text(f"var:\n  previously_selected_schema: {scheme}\n", encoding="utf8")
            with subprocess.Popen([server], cwd=root) as proc:
                try:
                    time.sleep(2)
                    if proc.poll() is not None:
                        raise RuntimeError("Installed WeaselServer did not start")
                    subprocess.run([sys.executable, "-B", "-X", "utf8", HERE.parent / "imm.py",
                                    client, scheme, scheme + "-edit.png", *sys.argv[1:]], timeout=180, check=True)
                finally:
                    stop()
    finally:
        if original is None:
            settings.unlink(missing_ok=True)
        else:
            settings.write_bytes(original)


if __name__ == "__main__":
    check()
