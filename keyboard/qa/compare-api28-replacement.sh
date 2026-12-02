#!/usr/bin/env bash
# Run on a disposable API 28 emulator. Use the same device for the public controls
# and the two debug builds, with a fresh installation before each replacement.
set -euo pipefail
pkg=biz.tujia.ime
component="$pkg/.TujiaIme"
[[ "$(adb shell getprop ro.build.version.sdk | tr -d '\r')" == 28 ]]
[[ "$(adb shell getprop ro.kernel.qemu | tr -d '\r')" == 1 || "$(adb shell getprop ro.boot.qemu | tr -d '\r')" == 1 ]]
if [[ -n "$(adb shell pm list packages "$pkg" | tr -d '\r')" ]]; then
  echo 'Use an emulator with no existing keyboard or fixture.' >&2
  exit 1
fi
setting() { adb shell settings get secure "$1" | tr -d '\r'; }
selected() {
  [[ "$1" == "$component" || "$1" == "$pkg/$pkg.TujiaIme" ]]
}

baseline44=upgrade/bizic-cipu-0.4.4-keyboard-typing.apk
baseline46=upgrade/bizic-cipu-0.4.6-keyboard-typing.apk
academy46=upgrade/bizic-cipu-0.4.6-academy-typing.apk
old_debug=upgrade/old-typing.apk
candidate_debug=upgrade/typing.apk
signer="$ANDROID_HOME/build-tools/35.0.0/apksigner"
aapt="$ANDROID_HOME/build-tools/35.0.0/aapt"
for apk in "$baseline44" "$baseline46" "$academy46" "$old_debug" "$candidate_debug"; do
  printf 'APK %s\n' "$apk"
  "$aapt" dump badging "$apk" | sed -n '1p'
  "$signer" verify --print-certs "$apk" | sed -n '/certificate SHA-256 digest/p'
done
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard

check_replacement() {
  local label="$1" before="$2" after="$3" seed="${4:-false}"
  local current enabled outcome=retained t
  printf '\nCASE %s\n' "$label"
  adb uninstall "$pkg" >/dev/null 2>&1 || true
  adb install "$before"
  for ((t=0; t<30; t++)); do
    [[ "$(adb shell ime list -a -s)" == *"$pkg/"* ]] && break
    sleep 1
  done
  adb shell ime enable "$component"
  adb shell ime set "$component"
  current=$(setting default_input_method)
  selected "$current"
  if "$seed"; then
    TUJIA_E2E_SUITE=upgrade-seed keyboard/device-test/run.sh "$before" keyboard/fixture.apk
  fi
  current=$(setting default_input_method)
  enabled=$(setting enabled_input_methods)
  printf 'BEFORE selected=%s enabled=%s\n' "$current" "$enabled"
  selected "$current"
  [[ "$enabled" == *"$pkg/"* ]]
  adb logcat -c
  adb install -r "$after"
  for ((t=0; t<=30; t++)); do
    current=$(setting default_input_method)
    enabled=$(setting enabled_input_methods)
    if (( t == 0 || t == 1 || t == 5 || t == 15 || t == 30 )); then
      printf 'AFTER poll=%s selected=%s enabled=%s\n' "$t" "$current" "$enabled"
    fi
    if (( t >= 5 )) && selected "$current" && [[ "$enabled" == *"$pkg/"* ]]; then
      break
    fi
    if (( t < 30 )); then sleep 1; fi
  done
  if ! selected "$current" || [[ "$enabled" != *"$pkg/"* ]]; then
    outcome=changed
    adb logcat -d -v brief InputMethodManagerService:V PackageManager:I ActivityManager:I '*:S' |
      awk '/biz[.]tujia[.]ime|InputMethodManagerService|inputmethod[.]latin/' | tail -65
  fi
  printf 'RESULT %s %s selected=%s enabled=%s\n' "$label" "$outcome" "$current" "$enabled"
}

run_flavor_prelude() {
  local label="$1" status=0
  printf '\nPRELUDE %s\n' "$label"
  adb uninstall "$pkg" >/dev/null 2>&1 || true
  python3 keyboard/qa/learning-upgrades.py --serial "$(adb get-serialno)" \
    --old-typing "$old_debug" --old-handwriting upgrade/old-handwriting.apk \
    --typing "$candidate_debug" --handwriting upgrade/handwriting.apk || status=$?
  printf 'PRELUDE RESULT %s exit=%s selected=%s enabled=%s\n' \
    "$label" "$status" "$(setting default_input_method)" "$(setting enabled_input_methods)"
}

for trial in 1 2; do
  run_flavor_prelude "test-candidate/$trial"
  check_replacement "test-46-keyboard-to-47-academy-after-prelude/$trial" "$old_debug" "$candidate_debug" true
  run_flavor_prelude "public-control/$trial"
  check_replacement "public-46-keyboard-to-46-academy-after-prelude/$trial" "$baseline46" "$academy46" true
done
adb uninstall "$pkg" >/dev/null
