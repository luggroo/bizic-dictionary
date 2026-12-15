"""Replay standard ZIP via two original Windows x64 DLLs. Never run an installer."""

import argparse
import hashlib
import os
from pathlib import Path
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
RIME = HERE.parent
SDK = "rime-1.18.0-Windows-msvc-x64.7z"
WEASEL = "weasel-0.17.4.0-installer.exe"
ARCHIVES = {
    SDK: ("librime", "1.18.0", "a10f0adabbe4aff889ce9555f9ebea9857d2ce565e25246efe9c9d878d3cbad7"),
    WEASEL: ("weasel", "0.17.4", "cf509534a8f5f8af9c98ed7cbb8f135439f145a8cbe7e50ede42bb5b5ab45c29"),
}
DLLS = {
    "weasel": "2d8f1bc3737635a11d9fb1bfca4dc9e70533633930a8a0142a81ca879c39c45b",
    "upstream": "61f5793a3dffd532b06cd9aef4db0314c4abcbf75d007e4b4da813bd910c7e62",
}


def digest(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()


def check(root, options):
    env = dict(os.environ, PYTHONUTF8="1", PYTHONDONTWRITEBYTECODE="1")

    def run(*args, **kw):
        return subprocess.run(args, cwd=root, env=env, check=True, text=True, encoding="utf-8", **kw)

    for file, (project, version, expected) in ARCHIVES.items():
        archive = (options.cache or root) / file
        if not archive.is_file():
            url = f"https://github.com/rime/{project}/releases/download/{version}/{file}"
            run("curl.exe" if os.name == "nt" else "curl", "-fsSL", "--retry", "3", "-o", archive, url)
        if digest(archive) != expected:
            raise ValueError(f"Wrong checksum for {file}")
        if file == SDK:
            run(options.extract, "x", "-y", "-oupstream", archive)
        else:
            # NSIS stores x86 and x64 under identical names. Select by hash.
            run(options.extract, "e", "-aou", "-oWeaselFiles", archive, "rime.dll")
    sdk = root / "upstream/dist"
    if options.wine:
        run("x86_64-w64-mingw32-g++-posix", "-static", "-std=c++17", "-DRIME_IMPORTS",
            "-I", sdk / "include", RIME / "probe.cc", sdk / "lib/rime.dll", "-o", "probe.exe")
        exe = root / "probe.exe"
    else:
        run("cmake", "-S", HERE, "-B", "build", "-A", "x64", f"-DSDK={sdk.as_posix()}")
        run("cmake", "--build", "build", "--config", "Release")
        exe = root / "build/Release/probe.exe"

    run(sys.executable, RIME / "package.py", root)
    package, = root.glob("Bizic-Desktop-*.zip")
    print(package.name, package.stat().st_size, "bytes", flush=True)
    for target, sha in DLLS.items():
        dll, = [p for p in root.glob("**/*.dll") if digest(p) == sha]
        folder = root / ("test-" + target)
        folder.mkdir()
        shutil.copyfile(dll, folder / "rime.dll")
        shutil.copyfile(exe, folder / "probe.exe")
        with ZipFile(package) as z:
            z.extractall(folder / "Desktop")
        (folder / "shared").mkdir()
        (folder / "shared/default.yaml").write_text("config_version: '1.0'\nschema_list: []\n", encoding="utf8")
        # Keep argv ASCII even when the isolated native working directory contains spaces.
        probe = ([options.wine] if options.wine else []) + [
            str((Path(folder.name) if options.wine else folder) / "probe.exe"),
            str(Path(folder.name) / "shared"),
            str(Path(folder.name) / "Desktop")]
        status = run(*probe, "--deploy", stdout=subprocess.PIPE).stdout.strip()
        print(target, sha, status, flush=True)
        assert "lua=1, bizic=0" in status and (folder / "Desktop/build/bizic.schema.yaml").is_file()
        run(sys.executable, RIME / "verify.py", *probe)
        ov = folder / "ov"
        run(sys.executable, RIME.parent / "tools/ov_preview.py", ov)
        rows = [s.split("\t") for s in (ov / "ov.tsv").read_text(encoding="utf8").splitlines()]
        keys = sorted({r[0] for r in rows})
        verbs = sorted({r[0] for r in rows if r[3] == "composed"})
        assert (len(keys), len(verbs)) == (480, 418)
        (ov / "composed").write_text("\n".join(verbs) + "\n", encoding="utf8")
        inputs = "".join(f"bizic {k}\n" for k in keys + [v + "-lie" for v in verbs])
        with (ov / "rime").open("wb") as out:
            run(*probe, "--all", input=inputs, stdout=out)
        run(sys.executable, RIME / "check_ov.py", ov, "--lua")


    if not options.wine and os.environ.get("RUNNER_ENVIRONMENT") == "github-hosted":
        sys.path.insert(0, str(RIME / "native"))
        import weasel
        weasel.test_official((options.cache or root) / WEASEL, root / "test-weasel",
                             Path("weasel-lua.png").resolve(), options.compare_merged)
    elif options.compare_merged:
        raise RuntimeError("Paired IMM requires a disposable GitHub-hosted Windows runner")
    if options.save_desktop:
        with package.open("rb") as src, options.save_desktop.open("xb") as dst:
            shutil.copyfileobj(src, dst)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=lambda p: Path(p).resolve(), help="existing archive directory")
    parser.add_argument("--compare-merged", type=lambda p: Path(p).resolve(strict=True),
                        help="CI only, paired Weasel IMM comparison using a local MSVC build")
    parser.add_argument("--save-desktop", type=Path, help="retain a new copy of the tested ZIP")
    parser.add_argument("--wine", help="optional absolute wine64 path on Linux")
    parser.add_argument("--extract", default="7z")
    args = parser.parse_args()
    with TemporaryDirectory(prefix="bizic-dll-") as tmp:
        check(Path(tmp), args)
