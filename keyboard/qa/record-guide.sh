set -euo pipefail
out=keyboard/build/guide-movie
mkdir -p "$out"
adb shell input keyevent KEYCODE_WAKEUP
adb shell wm dismiss-keyguard
adb shell wm size 720x1280
adb shell wm density 280
adb shell settings put system show_touches 1
adb shell settings put secure show_ime_with_hard_keyboard 1
adb install /tmp/guide-input/*.apk
adb install /tmp/guide-fixture.apk
adb shell ime enable biz.tujia.ime/.TujiaIme
adb shell ime set biz.tujia.ime/.TujiaIme
adb shell settings put global animator_duration_scale 1
adb logcat -c
adb shell am instrument -w -e suite setup-guide -e captureFailure 1 biz.tujia.ime.e2e/.KeyboardTest >"$out/guide.log" &
testpid=$!
for i in {1..70}; do
    adb logcat -d -s GuideMovie:I | grep -q ready && break
    kill -0 "$testpid" 2>/dev/null || break
    sleep 0.4
done
adb shell screenrecord --bit-rate 3200000 --time-limit 150 /sdcard/guide.mp4 &
video=$!
wait "$testpid" || true
adb shell 'pkill -INT screenrecord' || true
wait "$video" || true
adb pull /sdcard/guide.mp4 "$out/guide.mp4"
adb logcat -d -s GuideMovie:I > "$out/steps.txt"
cat "$out/guide.log"
grep -q 'outcome=PASS' "$out/guide.log"
