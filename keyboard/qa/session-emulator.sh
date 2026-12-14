#!/usr/bin/env bash
# Only the disposable emulator provisioned by android-phase2.yml.
set -euo pipefail
[[ "${GITHUB_ACTIONS:-}" == true && "$(adb shell getprop ro.kernel.qemu | tr -d '\r')" == 1 ]]
if adb shell pm path biz.tujia.ime | grep -q '^package:'; then
    echo 'An IME is already installed. Use a fresh test emulator.' >&2
    exit 2
fi
out=build/device-qa
mkdir -p "$out"
adb shell getprop ro.build.fingerprint > "$out/fingerprint.txt"
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard
failed=0
for suite in ipa-physical core learning-ime tone hand-words ipa chinese-input; do
    dir="$out/$suite"
    mkdir -p "$dir"
    TUJIA_E2E_SUITE="$suite" TUJIA_E2E_EVIDENCE="$dir" \
        bash device-test/run.sh build/qa-keyboard.apk build/fixture.apk 2>&1 | tee "$dir/guest.log" || failed=1
done
adb install build/qa-keyboard.apk
for round in 1 2 3; do
    bash qa/measure-android.sh build/perf.apk "$out/perf-$round" || failed=1
done
exit "$failed"
