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
# Android 15 can report a completed boot while PackageManager is still
# advertising a stale IME list after a fresh install. Wait for both keyboards.
await_ime() {
    local current methods attempt
    for ((attempt = 0; attempt < 60; ++attempt)); do
        current=$(adb shell settings get secure default_input_method | tr -d '\r')
        methods=$(adb shell ime list -a -s | tr -d '\r')
        if [[ -n "$current" && "$current" != null && "$current" != biz.tujia.ime/* ]] &&
           grep -Fqx "$current" <<< "$methods"; then
            if [[ "${1:-}" == baseline ]] ||
               grep -Fqx -e biz.tujia.ime/.TujiaIme -e biz.tujia.ime/biz.tujia.ime.TujiaIme <<< "$methods"; then
                return 0
            fi
        fi
        sleep 1
    done
    echo "IME registration failed for $current and the test IME. Registered IMEs: $methods" >&2
    return 1
}
failed=0
case "${1:-}" in
    ipa) suites=(ipa-physical ipa tone) ;;
    core) suites=(core) ;;
    features) suites=(learning-ime hand-words chinese-input) ;;
    # Also exercise the editor in fresh installations, independently of
    # earlier composition, handwriting, language and learning state.
    editing) suites=(ipa-detail punctuation live-output joined apical han-senses compact) ;;
    performance|upgrade) suites=() ;;
    *) echo "Specify ipa, core, features, editing, performance or upgrade." >&2; exit 2 ;;
esac
for suite in "${suites[@]}"; do
    # run.sh records the previous IME before it installs either APK.
    # Never take that snapshot while the default list is still empty.
    await_ime baseline
    dir="$out/$suite"
    mkdir -p "$dir"
    TUJIA_E2E_SUITE="$suite" TUJIA_E2E_EVIDENCE="$dir" \
        bash device-test/run.sh build/qa-keyboard.apk build/fixture.apk 2>&1 | tee "$dir/guest.log" || failed=1
done
if (( ${#suites[@]} )); then exit "$failed"; fi

if [[ "$1" == performance ]]; then
    # Both builds use the handwriting flavor, the pinned reader, debuggable=true
    # and CMake Debug with -O2. Alternate processes and start clean each time.
    for sample in legacy-1 keyboard-1 keyboard-2 legacy-2 legacy-3 keyboard-3; do
        echo "Testing $sample"
        adb install "build/qa-${sample%-*}.apk"
        await_ime
        COLD_ROUNDS=1 WARM_ROUNDS=2 KEY_ROUNDS=32 REFRESH_KEY_BOUNDS=true PERF_TIMEOUT_SECONDS=240 \
            bash qa/measure-android.sh build/perf.apk "$out/perf-$sample" || failed=1
        adb uninstall biz.tujia.ime
    done
    if (( failed == 0 )); then
        python3 qa/compare-session.py "$out" | tee "$out/comparison.json"
    fi
    exit "$failed"
fi

# Exercise in-place migration and rollback with simulated data only. The
# fixture's regular editor creates the word, without root, run-as or XML edits.
for transition in legacy-write keyboard-read legacy-read; do
    apk="build/qa-${transition%-*}.apk"
    adb install -r "$apk"
    await_ime
    dir="$out/$transition"
    mkdir -p "$dir"
    TUJIA_E2E_SUITE="upgrade-${transition#*-}" TUJIA_E2E_EVIDENCE="$dir" \
        bash device-test/run.sh "$apk" build/fixture.apk 2>&1 | tee "$dir/guest.log" || failed=1
done
adb uninstall biz.tujia.ime
exit "$failed"
