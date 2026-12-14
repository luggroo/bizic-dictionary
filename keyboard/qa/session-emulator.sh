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
# Both builds use the handwriting flavor, the pinned reader, debuggable=true
# and CMake Debug with -O2. Alternate processes and start clean each time.
for sample in legacy-1 keyboard-1 keyboard-2 legacy-2 legacy-3 keyboard-3; do
    adb install "build/qa-${sample%-*}.apk"
    COLD_ROUNDS=1 WARM_ROUNDS=2 KEY_ROUNDS=32 \
        bash qa/measure-android.sh build/perf.apk "$out/perf-$sample" || failed=1
    adb uninstall biz.tujia.ime
done
exit "$failed"
