"""Exercise the real GUI, including the non-silent Weasel wizard, on a fresh CI VM."""
import ctypes as ct
from ctypes import wintypes as wt
import os
from pathlib import Path
import struct
import subprocess
import sys
import time

import psutil
from PIL import ImageGrab

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "native"))
from weasel import capture, require_disposable_host, INSTALLER

EXE = Path("setup/Bizic-Weasel-Custom-IPA-Setup.exe").resolve()
OUT = Path("first-run")
PROFILE = Path(os.environ["APPDATA"]) / "Rime"
ui = ct.windll.user32
ui.SendMessageW.argtypes = [wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM]
ui.GetDlgItem.restype = wt.HWND


def caption(handle):
    buf = ct.create_unicode_buffer(512)
    ui.SendMessageW(wt.HWND(handle), 13, len(buf), ct.addressof(buf))  # WM_GETTEXT
    return buf.value


def windows(parent=None):
    found = []

    @ct.WINFUNCTYPE(wt.BOOL, wt.HWND, wt.LPARAM)
    def add(hwnd, _):
        if ui.IsWindowVisible(wt.HWND(hwnd)):
            found.append(hwnd)
        return True

    if parent:
        ui.EnumChildWindows(wt.HWND(parent), add, 0)
    else:
        ui.EnumWindows(add, 0)
    return found


def snapshot(hwnd, label, button):
    handle = wt.HWND(hwnd)
    ui.SetForegroundWindow(handle)
    time.sleep(.45)
    r = wt.RECT()
    assert ui.GetWindowRect(handle, ct.byref(r))
    assert 80 < r.right-r.left < 1100 and 50 < r.bottom-r.top < 900
    ImageGrab.grab(bbox=(r.left, r.top, r.right, r.bottom),
                   include_layered_windows=True).save(OUT / (label + ".png"))
    b = wt.RECT()
    assert ui.GetWindowRect(wt.HWND(button), ct.byref(b))
    print(label, caption(hwnd), caption(button), b.left-r.left, b.top-r.top,
          b.right-r.left, b.bottom-r.top)
    if not ui.PostMessageW(wt.HWND(button), 0xF5, 0, 0):  # BM_CLICK
        raise ct.WinError()
    time.sleep(.55)


def wizard():
    require_disposable_host()
    import winreg
    for view in [winreg.KEY_WOW64_32KEY, winreg.KEY_WOW64_64KEY]:
        for key in [r"Software\Rime\Weasel", r"Software\Microsoft\Windows\CurrentVersion\Uninstall\Weasel"]:
            try:
                with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, key, 0, winreg.KEY_READ | view):
                    raise RuntimeError("Not a clean machine")
            except FileNotFoundError:
                pass
    if PROFILE.exists():
        raise RuntimeError("Profile already exists")
    OUT.mkdir()
    ui.SetProcessDPIAware()
    wrapper = subprocess.Popen([EXE])
    process = psutil.Process(wrapper.pid)
    seen = set()
    logs = set()
    end = time.monotonic() + 105
    while wrapper.poll() is None:
        if time.monotonic() > end:
            raise TimeoutError("Last windows: " + str(seen))
        time.sleep(.2)
        owners = {wrapper.pid: EXE.name}
        for proc in process.children(recursive=True):
            try:
                owners[proc.pid] = proc.name()
            except psutil.NoSuchProcess:
                pass
        for hwnd in windows():
            pid = wt.DWORD()
            ui.GetWindowThreadProcessId(wt.HWND(hwnd), ct.byref(pid))
            name = owners.get(pid.value, "").lower()
            if name not in [EXE.name.lower(), INSTALLER.lower(), "weaselsetup.exe", "weaseldeployer.exe"]:
                continue
            title = caption(hwnd)
            if not title or not ui.IsWindowEnabled(wt.HWND(hwnd)):
                continue
            controls = {item: caption(item) for item in windows(hwnd)
                        if ui.IsWindowEnabled(wt.HWND(item))}
            primary = ui.GetDlgItem(wt.HWND(hwnd), 1)
            action = controls.get(primary, "").replace("&", "")
            info = (name, title, action)
            if info not in logs:
                print(info, [x[:50] for x in controls.values() if x][:12])
                logs.add(info)
            label = None
            button = primary
            if pid.value == wrapper.pid and title == "毕兹语输入法安装程序":
                for handle, text in controls.items():
                    if text == "开始安装":
                        label, button = "01-start", handle
                    if text == "关闭" and "七个毕兹语方案已部署" in controls.values():
                        label, button = "10-complete", handle
            elif name == INSTALLER.lower():
                if "Agree" in action or "同意" in action:
                    label = "02-license"
                elif "Install" in action or "安装" in action or "安裝" in action:
                    label = "03-folder"
                elif "Finish" in action or "完成" in action:
                    label = "09-finish"
                elif any("check for updates" in s or "檢查版本" in s or "检查版本" in s for s in controls.values()):
                    label, button = "08-updates", ui.GetDlgItem(wt.HWND(hwnd), 7)  # No on CI
            elif name == "weaselsetup.exe":
                if title in ["Setup Options", "【小狼毫】安装选项", "【小狼毫】安裝選項"]:
                    label = "04-options"
                elif title in ["Setup", "安装完成", "安裝完成"]:
                    label = "05-success"
            elif name == "weaseldeployer.exe":
                if title == "Select Schemas" or "方案" in title:
                    label = "06-schemas"
                elif title == "Select a Theme" or "風格" in title or "风格" in title:
                    label = "07-theme"
            # The success MessageBox can expose its sole OK button as IDCANCEL
            # instead of IDOK. Only accept known affirmative captions here.
            if label in {"05-success", "06-schemas", "07-theme"}:
                button = next((h for h, s in controls.items()
                               if s.replace("&", "").strip() in {"OK", "确定", "確定", "中"}), primary)
            if label == "08-updates":
                button = next((h for h, s in controls.items()
                               if s.replace("&", "").strip() in {"No", "否"}), button)
            if label and label not in seen and button in controls:
                snapshot(hwnd, label, button)
                seen.add(label)
                break
    if wrapper.returncode or "10-complete" not in seen:
        raise RuntimeError("First installation failed")
    subprocess.run([EXE.parent / "Check.exe", "--verify-profile", PROFILE], check=True)


def menu():
    # Same stock Weasel IPC as native/weasel.py, here with the installed service
    # and its actual preferences. No temporary schema override or user.yaml edits.
    import msvcrt
    time.sleep(2)
    server, = [p for p in psutil.process_iter(["name"]) if (p.info["name"] or "").lower() == "weaselserver.exe"]
    with open(rf"\\.\pipe\{os.environ['USERNAME']}\WeaselNamedPipe", "r+b", buffering=0) as pipe:
        kernel = ct.windll.kernel32
        handle = wt.HANDLE(msvcrt.get_osfhandle(pipe.fileno()))
        owner = wt.DWORD()
        assert kernel.GetNamedPipeServerProcessId(handle, ct.byref(owner)) and owner.value == server.pid
        assert kernel.SetNamedPipeHandleState(handle, ct.byref(wt.DWORD(2)), None, None)
        session = 0

        def send(command, key=0, body=""):
            packet = struct.pack("<III", 0x8000 + command, key, session)
            if body:
                packet = (packet + body.encode("utf-16-le")).ljust(65536, b"\0")
            assert pipe.write(packet) == len(packet)
            reply = pipe.read(65536)
            return struct.unpack("<I", reply[:4])[0], reply[4:].decode("utf-16-le").split("\0", 1)[0]

        session, reply = send(2, body="action=session\nsession.client_app=bizic.exe\nsession.client_type=ime\n.\n")
        assert session
        send(6)
        send(8, (24 << 24) | (100 << 12) | 100)
        print(reply)
        for i, (mode, keys, result) in enumerate([("bizic_phone_spell", "hox", "xo⁵⁵"),
                                                  ("bizic_phone", "wo", "ŋa³⁵"),
                                                  ("bizic_ipa", "nga35", "ŋa³⁵")], 1):
            _, reply = send(4, 0xffc1)
            time.sleep(.45)
            capture(server.pid, OUT / f"11-menu-{i}.png")
            assert "status.composing=1" in reply, reply
            send(4, ord(str(i)))
            for k in keys:
                _, reply = send(4, ord(k))
            time.sleep(.45)
            capture(server.pid, OUT / f"12-example-{i}.png")
            assert f"status.schema_id={mode}\n" in reply, reply
            _, reply = send(4, ord(" "))
            assert f"commit={result}\n" in reply, reply
            print(f"F4 {i} {mode} {keys} => {result}")
        send(3)


if __name__ == "__main__":
    wizard()
    menu()
