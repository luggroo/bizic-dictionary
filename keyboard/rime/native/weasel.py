"""Smoke-test a disposable WeaselServer via its 0.17.4 IPC protocol on hosted CI.

The installer is read as an archive. No TSF/IME registration, edits to an
installed client, system directories or input-method preferences are needed.
"""

import ctypes as ct
from ctypes import wintypes as wt
import hashlib
import json
import os
from pathlib import Path
import shutil
import struct
import subprocess
import sys
from tempfile import TemporaryDirectory
import time

HERE = Path(__file__).resolve().parent
INSTALLER = "weasel-0.17.4.0-installer.exe"
SHA256 = "cf509534a8f5f8af9c98ed7cbb8f135439f145a8cbe7e50ede42bb5b5ab45c29"


def require_disposable_host(*, first=True):
    # WeaselServer tries to shut down an existing server when it starts.
    if (sys.platform != "win32" or os.environ.get("RUNNER_ENVIRONMENT") != "github-hosted"
            or os.environ.get("GITHUB_ACTIONS") != "true"):
        raise SystemExit("This check is only for disposable GitHub-hosted Windows VMs")
    import winreg
    try:
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, r"Software\Rime\Weasel") as key:
            if first:
                raise SystemExit("Existing Weasel configuration")
            # The first service creates its own WinSparkle Updates key.
            # Never allow a configured profile to override this trial's
            # temporary APPDATA, even after the clean-host preflight.
            winreg.QueryValueEx(key, "RimeUserDir")
            raise SystemExit("Unexpected Weasel user directory")
    except FileNotFoundError:
        pass
    if "weaselserver.exe" in subprocess.check_output(
            ["tasklist", "/FI", "IMAGENAME eq WeaselServer.exe"], encoding="ascii",
            errors="replace").lower():
        raise SystemExit("Existing Weasel process")


def capture(pid, dest):
    """Save only the owning process's visible candidate window when available."""
    from PIL import ImageGrab
    gui = ct.windll.user32
    bounds = []

    @ct.WINFUNCTYPE(wt.BOOL, wt.HWND, wt.LPARAM)
    def collect(window, _):
        owner, rect = wt.DWORD(), wt.RECT()
        gui.GetWindowThreadProcessId(wt.HWND(window), ct.byref(owner))
        if (owner.value == pid and gui.IsWindowVisible(wt.HWND(window))
                and gui.GetWindowRect(wt.HWND(window), ct.byref(rect))
                and 40 <= rect.right - rect.left <= 1200 and 20 <= rect.bottom - rect.top <= 900):
            bounds.append((rect.left, rect.top, rect.right, rect.bottom))
        return True

    gui.EnumWindows(collect, 0)
    if bounds:
        # Exclude transparent rounded edges around the candidate panel.
        l, t, r, b = bounds[0]
        image = ImageGrab.grab(bbox=(l+7, t+7, r-7, b-7), include_layered_windows=True)
        image.save(dest)
        print("Captured Weasel window", bounds[0])
    else:
        print("No visible Weasel window on this runner")


def typing_cases(schema):
    if schema.endswith("_spell"):
        # Same keys as the mixed profile, but wo must no longer commit ngá.
        return [("ngaf", "ngá"), ("gaf-bo-la", "gá-bola"), ("wo", "wō")]
    cases = [("wo", "ngá"), ("mairou", "sǐ pū"), ("gaf-bo-la", "gá-bola"), ("ngaf", "ngá")]
    if schema.endswith("_ipa"):
        vectors = json.loads(subprocess.check_output(
            [sys.executable, "-X", "utf8", HERE.parent / "verify.py", "--cases"]))
        cases = [(keys, result) for mode, keys, result, _ in vectors if mode == "bizic_ipa"]
        assert len(cases) >= 52
        edits = (HERE.parent / "ipa-typing.tsv").read_text(encoding="utf8").splitlines()
        assert len(edits) >= 42
        cases.extend(line.split("\t") for line in edits)
    else:
        # Down selects the promoted readings and then crosses the page
        # boundary. Check both Weasel IPC and the text in a Win32 EDIT.
        native = schema == "bizic_native"
        cases.extend([("qima", "jì"), ("qima]]", "qīmā" if native else "qímā"),
                      ("qima]]]" if native else "qima]]]]", "qímā" if native else "qīmā"),
                      ("qima]]]]]]", "jī")])
    return cases


def exercise(server, shot, schema):
    # Match GetPipeName, PipeMessage and KeyEvent from rime/weasel 0.17.4.
    import msvcrt
    name = rf"\\.\pipe\{os.environ['USERNAME']}\WeaselNamedPipe"
    for _ in range(100):
        if server.poll() is not None:
            raise RuntimeError(f"WeaselServer exited with {server.returncode}")
        try:
            pipe = open(name, "r+b", buffering=0)
            break
        except OSError:
            time.sleep(.2)
    else:
        raise TimeoutError("WeaselServer pipe not ready")

    with pipe:
        handle = wt.HANDLE(msvcrt.get_osfhandle(pipe.fileno()))
        owner = wt.DWORD()
        kernel = ct.windll.kernel32
        if (not kernel.GetNamedPipeServerProcessId(handle, ct.byref(owner))
                or owner.value != server.pid):
            raise RuntimeError("Wrong WeaselServer process")
        if not kernel.SetNamedPipeHandleState(handle, ct.byref(wt.DWORD(2)), None, None):
            raise ct.WinError()

        def send(command, key=0, session=0, body=""):
            packet = struct.pack("<III", 0x8000 + command, key, session)
            if body:
                packet = (packet + body.encode("utf-16-le")).ljust(65536, b"\0")
            if pipe.write(packet) != len(packet):
                raise OSError("Incomplete Weasel IPC write")
            reply = pipe.read(65536)
            status, = struct.unpack("<I", reply[:4])
            return status, reply[4:].decode("utf-16-le").split("\0", 1)[0]

        session, init = send(2, body="action=session\nsession.client_app=bizic.exe\n"
                                    "session.client_type=ime\n.\n")
        assert session and f"status.schema_id={schema}\n" in init, init
        send(6, 0, session)
        send(8, (24 << 24) | (100 << 12) | 100, session)
        cases = typing_cases(schema)
        keycodes = {"<": 0xff08, ">": 0xff09, "]": 0xff54, "[": 0xff52}
        for keys, expected in cases:
            for char in keys:
                shift = int(char.isupper() or char == "?")
                _, reply = send(4, keycodes.get(char, ord(char)) | (shift << 16), session)
            assert "status.composing=1\n" in reply, reply
            if keys in ("mairou", "nga35n>") or (keys == "wo" and schema.endswith("_spell")):
                time.sleep(.5)
                capture(server.pid, shot)
            if keys in ("qima", "qima]]]]]]"):
                time.sleep(.5)
                page = 1 if keys == "qima" else 2
                capture(server.pid, shot.with_stem(f"{shot.stem}-qima-{page}"))
            _, reply = send(4, ord(" "), session)
            assert f"commit={expected}\n" in reply, reply
            print("WeaselServer IPC", keys, "=>", expected)
        print(f"{schema}: {len(cases)} WeaselServer IPC commits passed")
        if schema in ("bizic", "bizic_native"):
            # Switch in the running client. F4 opens the menu, another F4
            # highlights the next schema (skipping options), Space selects.
            for target, expected in [(schema + "_spell", "wō"), (schema, "ngá")]:
                _, menu = send(4, 0xffc1, session)
                assert "status.composing=1\n" in menu, menu
                if target.endswith("_spell"):
                    time.sleep(.5)
                    capture(server.pid, shot.with_stem(shot.stem + "-schemas"))
                send(4, 0xffc1, session)
                send(4, ord(" "), session)
                send(4, ord("w"), session)
                _, reply = send(4, ord("o"), session)
                assert f"status.schema_id={target}\n" in reply, reply
                _, reply = send(4, ord(" "), session)
                assert f"commit={expected}\n" in reply, reply
                print("Weasel F4 switch", target, "wo =>", expected)
        send(3, 0, session)


def write_test_defaults(data):
    # Only for disposable Windows hosts. Do not patch a user's hotkeys.
    (data / "default.yaml").write_text(
        "config_version: '1.0'\nschema_list: []\nswitcher: {hotkeys: [F4]}\n"
        "menu: {page_size: 9}\n", encoding="utf8")


def test(build, temp, shot, archive):
    host, data, user = stage_server(archive, temp)
    binaries = build / "bin/Release"
    shutil.copyfile(binaries / "rime.dll", host / "rime.dll")
    write_test_defaults(data)
    compiler = build / "plugins/bizic/Release/bizic-compile.exe"
    subprocess.run([sys.executable, "-B", HERE / "stage.py", user, "--compiler", compiler], check=True)
    subprocess.run([binaries / "bizic-probe.exe", data, user, "--deploy"], check=True, cwd=host)
    run_server(host, data, user, shot, "bizic_native")


def test_official(archive, folder, shot, merged=None):
    """One strict preflight for a paired run in separate temporary profiles."""
    require_disposable_host()
    if merged is not None:
        with TemporaryDirectory() as directory:
            test(merged, Path(directory), shot.with_name("weasel-candidates.png"), archive)
    with TemporaryDirectory() as root:
        host, data, user = stage_server(archive, Path(root))
        shutil.copyfile(folder / "rime.dll", host / "rime.dll")
        shutil.copyfile(folder / "shared/default.yaml", data / "default.yaml")
        shutil.copytree(folder / "Desktop", user, ignore=shutil.ignore_patterns("user.yaml"))
        run_server(host, data, user, shot, "bizic")


def stage_server(archive, temp):
    if hashlib.sha256(archive.read_bytes()).hexdigest() != SHA256:
        raise RuntimeError("Weasel installer checksum mismatch")
    host = temp / "host"
    # Extract the client, server, UI dependency and style. Do not
    # extract rime.dll. Each trial copies exactly one engine into the sandbox.
    subprocess.run(["7z", "x", "-aou", "-o" + str(host), archive, "weaselx64.ime", "WeaselServer.exe",
                    "WinSparkle.dll", "data/weasel.yaml"], check=True)
    server = host / "WeaselServer.exe"
    if hashlib.sha256(server.read_bytes()).hexdigest() != (
            "fef5af4516092a1ca26e4e307d118583ad3ff5df547a35fb66cb490ff99ef35b"):
        raise RuntimeError("Expected the x64 Weasel server")
    return host, host / "data", temp / "profile/Rime"


def run_server(host, data, user, shot, schema):
    server = host / "WeaselServer.exe"
    temp = host.parent
    shutil.copyfile(data / "weasel.yaml", user / "build/weasel.yaml")
    profiles = [(user, schema, shot)]
    for variant in ("spell", "ipa"):
        profile = temp / (variant + "-profile/Rime")
        shutil.copytree(user, profile)
        mode = schema + "_" + variant
        (profile / "user.yaml").write_text(f"var:\n  previously_selected_schema: {mode}\n",
                                           encoding="utf8")
        profiles.append((profile, mode, shot.with_stem(shot.stem + "-" + variant)))
    for profile, mode, image in profiles:
        env = dict(os.environ, APPDATA=str(profile.parent), TEMP=str(temp), TMP=str(temp))
        require_disposable_host(first=False)
        with subprocess.Popen([server], cwd=host, env=env) as proc:
            try:
                time.sleep(1)  # The IPC listener starts before the engine initializes.
                exercise(proc, image, mode)
                result = subprocess.run(
                    [sys.executable, "-B", "-X", "utf8", HERE.parent / "windows/imm.py",
                     host / "weaselx64.ime", mode, image.with_stem(image.stem + "-edit").resolve()],
                    cwd=host, env=env, timeout=180)
                if result.returncode == 77:
                    print(f"::warning::{mode} Win32 EDIT unavailable. IPC only.")
                else:
                    result.check_returncode()
            finally:
                if proc.poll() is None:
                    proc.terminate()


if __name__ == "__main__":
    require_disposable_host()
    with TemporaryDirectory() as root:
        archive = Path(root) / INSTALLER
        subprocess.run(["curl.exe", "-fSL", "--retry", "3", "-o", archive,
                        "https://github.com/rime/weasel/releases/download/0.17.4/" + INSTALLER], check=True)
        test(Path(sys.argv[1]).resolve(), Path(root), Path(sys.argv[2]), archive)
