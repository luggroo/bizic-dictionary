set -euo pipefail
mkdir -p keyboard/build/guide-movie
adb shell wm size 720x1280
adb shell wm density 280
adb shell settings put system show_touches 1
adb shell settings put system font_scale 1
adb shell settings put global animator_duration_scale 1
adb shell settings put secure show_ime_with_hard_keyboard 1
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard
adb root
adb wait-for-device
adb shell setprop persist.sys.locale zh-CN
adb shell stop
adb shell start
adb wait-for-device
for i in {1..60}; do adb shell pm list packages 2>/dev/null | grep -q com.android.settings && break; sleep 1; done
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard
python3 keyboard/qa/film-first-run.py
