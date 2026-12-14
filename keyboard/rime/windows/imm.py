"""Call the stock x64 Weasel IMM client against a disposable Win32 EDIT.

No installation, registry entries, global key injection or TSF registration.
The editor receives only IME messages. It never receives the expected text.
Run only from native/weasel.py on a new Windows runner.
"""
import ctypes as ct
from ctypes import wintypes as wt
import hashlib
import os
from pathlib import Path
import sys
import time

from PIL import ImageGrab


def test(client, schema, shot):
    if (os.environ.get("RUNNER_ENVIRONMENT") != "github-hosted" or
            os.environ.get("GITHUB_ACTIONS") != "true" or ct.sizeof(ct.c_void_p) != 8):
        raise RuntimeError("Requires a disposable x64 GitHub host")
    if hashlib.sha256(client.read_bytes()).hexdigest() != (
            "65e12a12c7ff5905c724182d01595ea7e8c09abe4d091a6ad2858591394293e9"):
        raise ValueError("Unexpected Weasel IMM client")
    ui, imm = ct.windll.user32, ct.windll.imm32
    module = ct.WinDLL(str(client.resolve()))
    ui.CreateWindowExW.restype = ui.GetForegroundWindow.restype = wt.HWND
    imm.ImmCreateContext.restype = wt.HANDLE
    imm.ImmAssociateContext.restype = wt.HANDLE
    ui.VkKeyScanW.argtypes, ui.VkKeyScanW.restype = [wt.WCHAR], ct.c_short
    ui.SendMessageW.argtypes = [wt.HWND, wt.UINT, wt.WPARAM, wt.LPARAM]
    # Visible, top-level EDIT. Associate only our own input context.
    hwnd = wt.HWND(ui.CreateWindowExW(0, "EDIT", "", 0x10C00080, 40, 60, 680, 96,
                                     None, None, None, None))
    if not hwnd:
        raise RuntimeError("CreateWindowExW failed")
    imc = wt.HANDLE(imm.ImmCreateContext())
    if not imc:
        print("IMM unavailable: no input context on this image")
        return 77
    old = wt.HANDLE(imm.ImmAssociateContext(hwnd, imc))
    ui.SetFocus(hwnd)
    font_factory = ct.windll.gdi32.CreateFontW
    font_factory.restype = wt.HANDLE
    font = font_factory(-26, 0, 0, 0, 400, 0, 0, 0, 1, 0, 0, 0, 0, "Segoe UI")
    ui.SendMessageW(hwnd, 0x30, font, 1)  # WM_SETFONT

    def pump():
        event = wt.MSG()
        while ui.PeekMessageW(ct.byref(event), None, 0, 0, 1):
            ui.TranslateMessage(ct.byref(event))
            ui.DispatchMessageW(ct.byref(event))

    def press(key):
        vk = {"<": 8, ">": 9, "[": 38, "]": 40}.get(key, ui.VkKeyScanW(key))
        if vk < 0 or vk >> 8 > 1:
            raise ValueError("Expected a US-compatible keyboard layout")
        state = (wt.BYTE * 256)()
        if vk >> 8:
            state[16] = 0x80  # VK_SHIFT
        vk &= 255
        state[vk] = 0x80
        data = 1 | (ui.MapVirtualKeyW(vk, 0) << 16)
        accepted = module.ImeProcessKey(imc, vk, wt.LPARAM(data), state)
        pump()
        if not accepted:
            raise RuntimeError(f"Weasel rejected {key!r}")

    cases = [("mairou", "sǐ pū"), ("gaf-bo-la", "gá-bola"), ("ngaf", "ngá")]
    if schema.endswith("_ipa"):
        cases = [("nga35n>", "ŋa³⁵ŋ"), ("m:35", "m̩³⁵"), ("ng:55", "ŋ̍⁵⁵"),
                 ("Cih21", "ɕɨ²¹"), ("kha~35", "kʰã³⁵"), ("tjha55nga24<5", "tɕʰa⁵⁵ŋa²⁵")]
    if not module.ImeSelect(imc, True):
        raise RuntimeError("ImeSelect failed")
    try:
        if not imm.ImmGetOpenStatus(imc):
            print("IMM unavailable: open status disabled for the current keyboard layout")
            return 77
        module.ImeSetActiveContext(imc, True)
        pump()
        for keys, expected in cases:
            ui.SendMessageW(hwnd, 0xB1, 0, -1)  # EM_SETSEL, replace previous result
            for key in keys + " ":
                press(key)
            actual = ct.create_unicode_buffer(512)
            for _ in range(20):
                time.sleep(.025)
                pump()
                ui.GetWindowTextW(hwnd, actual, len(actual))
                if actual.value == expected:
                    break
            print(schema, "Win32 EDIT", keys, repr(actual.value), flush=True)
            if actual.value != expected:
                raise AssertionError((keys, actual.value, expected))
        rect = wt.RECT()
        if ui.GetWindowRect(hwnd, ct.byref(rect)) and ui.GetForegroundWindow() == hwnd.value:
            ImageGrab.grab(bbox=(rect.left, rect.top, rect.right, rect.bottom)).save(shot)
    finally:
        module.ImeSetActiveContext(imc, False)
        module.ImeSelect(imc, False)
        imm.ImmAssociateContext(hwnd, old)
        imm.ImmDestroyContext(imc)
        ui.DestroyWindow(hwnd)
        ct.windll.gdi32.DeleteObject(wt.HANDLE(font))
    return 0


if __name__ == "__main__":
    sys.exit(test(Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3])))
