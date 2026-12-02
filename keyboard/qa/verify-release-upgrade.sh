#!/usr/bin/env bash
# Run only on an isolated Android emulator: this removes the test package.
set -euo pipefail
: "${VERSION_CODE:?Set VERSION_CODE from the candidate APK manifest}"
pkg=biz.tujia.ime
ime="$pkg/.TujiaIme"
if [[ "$(adb shell getprop ro.kernel.qemu | tr -d '\r')" != 1 &&
      "$(adb shell getprop ro.boot.qemu | tr -d '\r')" != 1 ]]; then
  echo 'Run the package replacement checks on a disposable Android emulator.' >&2
  exit 1
fi
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard
verify_pair() {
    local old_apk="$1" new_apk="$2" check_user_state="$3"
    local i current enabled package_info
    echo "Testing $old_apk -> $new_apk"
    adb uninstall "$pkg" >/dev/null 2>&1 || true
    adb install "$old_apk"
    for ((i=0; i<30; i++)); do
      adb shell ime list -a -s | tr -d '\r' | grep -Fq "$pkg/" && break
      sleep 1
    done
    adb shell ime enable "$ime"
    adb shell ime set "$ime"
    if "$check_user_state"; then
      TUJIA_E2E_SUITE=upgrade-seed device-test/run.sh "$old_apk" fixture.apk
    fi
    adb install -r "$new_apk"
    for ((i=0; i<30; i++)); do
      current=$(adb shell settings get secure default_input_method | tr -d '\r')
      enabled=$(adb shell ime list -s | tr -d '\r')
      if [[ ( "$current" == "$ime" || "$current" == "$pkg/$pkg.TujiaIme" ) && "$enabled" == *"$pkg/"* ]]; then
        break
      fi
      sleep 1
    done
    if (( i == 30 )); then
      echo "IME after upgrade: selected=$current enabled=$enabled" >&2
      exit 1
    fi
    if "$check_user_state"; then
      TUJIA_E2E_SUITE=upgrade-read device-test/run.sh "$new_apk" fixture.apk
    fi
    package_info=$(adb shell dumpsys package "$pkg")
    grep -Fq "versionCode=$VERSION_CODE " <<< "$package_info"
}

if [[ -n "${PREVIOUS_VERSION:-}" ]]; then
  : "${VERSION:?Set VERSION to the signed candidate version}"
  for variant in academy-handwriting academy-typing keyboard-handwriting keyboard-typing; do
    verify_pair "old/bizic-cipu-$PREVIOUS_VERSION-$variant.apk" "signed/bizic-cipu-$VERSION-$variant.apk" false
  done
  verify_pair "old/bizic-cipu-$PREVIOUS_VERSION-keyboard-typing.apk" "signed/bizic-cipu-$VERSION-academy-typing.apk" true
else
  # The diagnostic upgrade workflow supplies its own APK matrix.
  for old_apk in old/*.apk; do
    for new_apk in signed/*.apk; do
      check_user_state=false
      if [[ "$old_apk" == old/bizic-cipu-0.4.6-keyboard-typing.apk && "$new_apk" == *-academy-typing.apk ]]; then
        check_user_state=true
      fi
      verify_pair "$old_apk" "$new_apk" "$check_user_state"
    done
  done
fi
