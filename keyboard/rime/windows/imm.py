"""Call the stock x64 Weasel IMM client against a disposable Win32 EDIT.

No installation, registry entries, global key injection or TSF registration.
The editor receives only IME messages. It never receives the expected text.
Run only from native/weasel.py on a new Windows runner.
"""
import ctypes as ct
from ctypes import wintypes as wt
import hashlib
import json
import math
import os
from pathlib import Path
import sys
import time
import unicodedata

from PIL import ImageGrab

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "native"))
from weasel import typing_cases
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from ipa_corpus import phrases


def test(client, schema, shot, *, custom_ipa=False):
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

    def press(key, *, boundary=False):
        vk = {"<": 8, ">": 9, "[": 38, "]": 40}.get(key, ui.VkKeyScanW(key))
        if vk < 0 or vk >> 8 > 1:
            raise ValueError("Expected a US-compatible keyboard layout")
        state = (wt.BYTE * 256)()
        if vk >> 8:
            state[16] = 0x80  # VK_SHIFT
        vk &= 255
        state[vk] = 0x80
        data = 1 | (ui.MapVirtualKeyW(vk, 0) << 16)
        start = time.perf_counter_ns()
        accepted = module.ImeProcessKey(imc, vk, wt.LPARAM(data), state)
        pump()
        elapsed = time.perf_counter_ns() - start
        if not accepted and boundary and key in ("-", " "):
            event = wt.MSG(hwnd, 0x100, vk, data)  # WM_KEYDOWN
            if not ui.TranslateMessage(ct.byref(event)):
                raise RuntimeError(f"Could not translate delimiter {key!r}")
            pump()
        elif not accepted:
            raise RuntimeError(f"Weasel rejected {key!r}")
        return elapsed

    if custom_ipa and schema not in ("bizic", "bizic_spell"):
        from test_custom_ipa import vectors
        cases = vectors(schema)
    else:
        cases = typing_cases(schema)
    if not module.ImeSelect(imc, True):
        raise RuntimeError("ImeSelect failed")
    try:
        if not imm.ImmGetOpenStatus(imc):
            print("IMM unavailable: open status disabled for the current keyboard layout")
            return 77
        module.ImeSetActiveContext(imc, True)
        pump()

        def compose(keys, expected, start=0, end=-1, timing=None):
            ui.SendMessageW(hwnd, 0xB1, start, end)  # EM_SETSEL
            for key in keys:
                sample = press(key)
                if timing is not None:
                    timing["keys"].append(sample)
            commit = press(" ")
            if timing is not None:
                timing["commits"].append(commit)
            actual = ct.create_unicode_buffer(512)
            for attempt in range(21):
                if attempt or timing is None:
                    time.sleep(.025)
                pump()
                ui.GetWindowTextW(hwnd, actual, len(actual))
                if actual.value == expected:
                    break
            if timing is None:
                print(schema, "Win32 EDIT", keys, repr(actual.value), flush=True)
            if actual.value != expected:
                raise AssertionError((keys, actual.value, expected))
        for keys, expected in cases:
            compose(keys, expected)
        print(schema, len(cases), "Win32 EDIT commits passed", flush=True)
        if schema.endswith("_ipa"):
            # Warm IMM service and edit control, same vectors and order.
            # Exclude GetWindowText polling, selection changes and screenshots.
            for trial in range(1, 4):
                samples = {"keys": [], "commits": []}
                for keys, expected in cases:
                    compose(keys, expected, timing=samples)
                report = {"schema": schema, "trial": trial}
                for name, values in samples.items():
                    values.sort()
                    report[name] = {"count": len(values), **{
                        f"p{q}_us": values[math.ceil(q * len(values) / 100) - 1] / 1000
                        for q in (50, 95, 99)}}
                print("Weasel IMM timing", json.dumps(report), flush=True)
            # Replace each prior line and leave the caret alone between
            # segments. Only the IME can commit phonetic text. Forward an
            # unconsumed Space or hyphen to normal Windows key translation.
            segmented = phrases(explicit_h=custom_ipa)
            commits = keys = boundaries = 0
            for seq, expected in segmented:
                ui.SendMessageW(hwnd, 0xB1, 0, -1)
                for part in seq:
                    if part in ("-", " "):
                        press(part, boundary=True)
                        boundaries += 1
                    else:
                        for char in part:
                            press(char)
                        keys += len(part)
                        press(" ")
                        commits += 1
                actual = ct.create_unicode_buffer(512)
                for attempt in range(21):
                    if attempt:
                        time.sleep(.025)
                    pump()
                    ui.GetWindowTextW(hwnd, actual, len(actual))
                    if unicodedata.normalize("NFD", actual.value) == expected:
                        break
                else:
                    raise AssertionError((seq, actual.value, expected))
                left, right = wt.DWORD(), wt.DWORD()
                ui.SendMessageW(hwnd, 0xB0, ct.addressof(left), ct.addressof(right))
                units = len(actual.value.encode("utf-16-le")) // 2
                if left.value != units or right.value != units:
                    raise AssertionError((seq, units, left.value, right.value))
            print(schema, "Win32 EDIT segmented IPA passed:", len(segmented), "lines,",
                  keys, "keys,", commits, "commits,", boundaries, "boundaries", flush=True)
            # The following positions count UTF-16 units including combining
            # marks. Seed the field only through the official input client.
            compose("tjHa55nga24<5" if custom_ipa else "tjha55nga24<5", "tɕʰa⁵⁵ŋa²⁵")
            compose("m:35", "tɕʰa⁵⁵m̩³⁵ŋa²⁵", 6, 6)
            compose("ng:55", "tɕʰa⁵⁵ŋ̍⁵⁵ŋa²⁵", 6, 10)
            start, end = wt.DWORD(), wt.DWORD()
            ui.SendMessageW(hwnd, 0xB0, ct.addressof(start), ct.addressof(end))  # EM_GETSEL
            if (start.value, end.value) != (10, 10):
                raise AssertionError(("post-commit caret", start.value, end.value))
            print(schema, "Win32 EDIT insertion, replacement and caret passed", flush=True)
            if custom_ipa:
                compose("tjha55tjHa55", "tɕha⁵⁵tɕʰa⁵⁵")
        # Capture only our opaque client area. The non-client shadow can
        # expose fragments of unrelated windows behind the editor.
        rect, origin = wt.RECT(), wt.POINT()
        if (ui.GetClientRect(hwnd, ct.byref(rect)) and ui.ClientToScreen(hwnd, ct.byref(origin))
                and ui.GetForegroundWindow() == hwnd.value):
            ImageGrab.grab(bbox=(origin.x, origin.y, origin.x + rect.right,
                                origin.y + rect.bottom)).save(shot)
    finally:
        module.ImeSetActiveContext(imc, False)
        module.ImeSelect(imc, False)
        imm.ImmAssociateContext(hwnd, old)
        imm.ImmDestroyContext(imc)
        ui.DestroyWindow(hwnd)
        ct.windll.gdi32.DeleteObject(wt.HANDLE(font))
    return 0


if __name__ == "__main__":
    sys.exit(test(Path(sys.argv[1]), sys.argv[2], Path(sys.argv[3]),
                  custom_ipa=sys.argv[4:] == ["--custom-ipa"]))
