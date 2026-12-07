package biz.tujia.ime;

import android.content.Context;
import android.graphics.Rect;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.inputmethod.InputMethodManager;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.TextView;

/** A coach bar in the existing setup activity. The trial editor remains the IME target. */
final class KeyboardGuide {
    enum Step { ENABLE, SELECT, TRIAL, PINYIN, LOOKUP, OUTPUT, FUZZY, HAND, IPA, DIALECTS, DETAIL }
    static final String COMMAND = "biz.tujia.ime.GUIDE";
    private final LinearLayout bar;
    private final Context strings;
    private final View enable, select;
    private final EditText trial;
    private final InputMethodManager keyboard;
    private final Runnable showFuzzy;
    private final TextView instruction, demo;
    private final Button next;
    private int index = -1;

    KeyboardGuide(android.widget.FrameLayout root, Context strings, EditText trial, View enable, View select,
                  InputMethodManager keyboard, boolean dark, Runnable showFuzzy) {
        this.strings = strings;
        this.trial = trial;
        this.enable = enable;
        this.select = select;
        this.keyboard = keyboard;
        this.showFuzzy = showFuzzy;
        Context context = root.getContext();
        bar = new LinearLayout(context);
        bar.setOrientation(LinearLayout.VERTICAL);
        int pad = (int) (12 * root.getResources().getDisplayMetrics().density);
        bar.setPadding(pad, pad, pad, pad / 2);
        android.graphics.drawable.GradientDrawable background = new android.graphics.drawable.GradientDrawable();
        background.setColor(dark ? 0xff263e61 : 0xffe6efff);
        background.setCornerRadius(16 * root.getResources().getDisplayMetrics().density);
        bar.setBackground(background);
        bar.setElevation(12 * root.getResources().getDisplayMetrics().density);
        bar.setVisibility(View.GONE);
        android.widget.FrameLayout.LayoutParams placement = new android.widget.FrameLayout.LayoutParams(
                -1, -2, Gravity.BOTTOM);
        placement.setMargins(pad, pad, pad, pad);
        root.addView(bar, placement);
        instruction = new TextView(context);
        SettingsText.OPTION.apply(instruction);
        instruction.setTextColor(dark ? 0xffffffff : 0xff18345c);
        instruction.setAccessibilityLiveRegion(View.ACCESSIBILITY_LIVE_REGION_POLITE);
        bar.addView(instruction);
        LinearLayout controls = new LinearLayout(context);
        controls.setGravity(Gravity.CENTER_VERTICAL);
        bar.addView(controls);
        demo = new TextView(context);
        SettingsText.NOTE.apply(demo);
        demo.setTextColor(dark ? 0xffbcd6ff : 0xff245a9b);
        demo.setImportantForAccessibility(View.IMPORTANT_FOR_ACCESSIBILITY_NO);
        controls.addView(demo, new LinearLayout.LayoutParams(0, -2, 1));
        Button skip = button(context, strings.getString(R.string.guide_skip));
        skip.setTextColor(dark ? 0xffd7e6ff : 0xff174a88);
        skip.setOnClickListener(v -> restore(-1));
        controls.addView(skip);
        next = button(context, strings.getString(R.string.guide_next));
        next.setTextColor(dark ? 0xffd7e6ff : 0xff174a88);
        next.setOnClickListener(v -> {
            int following = index + 1;
            if (!Handwriting.ENABLED && following == Step.HAND.ordinal()) following++;
            restore(following);
        });
        controls.addView(next);
    }

    private static Button button(Context context, String label) {
        Button button = new Button(context, null, android.R.attr.borderlessButtonStyle);
        SettingsText.ACTION.apply(button);
        button.setText(label);
        button.setAllCaps(false);
        button.setMinWidth(0);
        button.setMinimumWidth(0);
        return button;
    }

    private String originalText;
    private int originalStart, originalEnd;

    void start() {
        if (index < 0) {
            KeyboardSettings.startPractice(trial.getContext());
            originalText = trial.getText().toString();
            originalStart = trial.getSelectionStart();
            originalEnd = trial.getSelectionEnd();
            trial.setText("");
        }
        restore(0);
        keyboard.restartInput(trial);
    }

    void save(Bundle out) {
        out.putInt("guide_step", index);
        out.putString("guide_original", originalText);
        out.putInt("guide_start", originalStart);
        out.putInt("guide_end", originalEnd);
    }

    void resume(Bundle state) {
        originalText = state.getString("guide_original");
        originalStart = state.getInt("guide_start");
        originalEnd = state.getInt("guide_end");
        if (state.getInt("guide_step", -1) >= 0) restore(state.getInt("guide_step"));
    }

    void restore(int position) {
        index = position >= 0 && position < Step.values().length ? position : -1;
        trial.setPrivateImeOptions(index < 0 ? null : COMMAND + "/" + Step.values()[index].name());
        if (index < 0) {
            bar.setVisibility(View.GONE);
            send("");
            if (originalText != null) {
                trial.setText(originalText);
                trial.setSelection(Math.max(0, originalStart), Math.max(0, originalEnd));
                originalText = null;
                keyboard.restartInput(trial);
            }
            return;
        }
        Step step = Step.values()[index];
        android.widget.FrameLayout.LayoutParams placement = (android.widget.FrameLayout.LayoutParams) bar.getLayoutParams();
        placement.gravity = step == Step.FUZZY ? Gravity.TOP : Gravity.BOTTOM;
        bar.setLayoutParams(placement);
        String[] steps = strings.getResources().getStringArray(R.array.keyboard_guide);
        int count = Step.values().length - (Handwriting.ENABLED ? 0 : 1);
        int number = index + 1 - (!Handwriting.ENABLED && index > Step.HAND.ordinal() ? 1 : 0);
        bar.setVisibility(View.VISIBLE);
        instruction.setText(number + "/" + count + "   " + steps[index]);
        next.setText(strings.getText(step == Step.DETAIL ? R.string.setup_done : R.string.guide_next));
        String[] frames = strings.getResources().getStringArray(R.array.keyboard_guide_motion)[index].split("\\|");
        demo.setText(frames[0]);
        for (int i = 1; i < frames.length; i++) {
            String frame = frames[i];
            demo.postDelayed(() -> {
                if (index == position && bar.isAttachedToWindow()) { demo.setText(frame); pulse(demo); }
            }, i * 620L);
        }
        if (step == Step.ENABLE || step == Step.SELECT) {
            pulse(step == Step.ENABLE && enable.isShown() ? enable : select);
            return;
        }
        if (step == Step.FUZZY) {
            send("");
            keyboard.hideSoftInputFromWindow(trial.getWindowToken(), 0);
            showFuzzy.run();
            return;
        }
        trial.requestFocus();
        trial.post(() -> {
            if (index != position) return;
            trial.requestRectangleOnScreen(new Rect(0, 0, trial.getWidth(), trial.getHeight()));
            keyboard.showSoftInput(trial, InputMethodManager.SHOW_IMPLICIT);
            send(step.name());
            trial.postDelayed(() -> {
                if (index == position) send(step.name());
            }, 600);
        });
        if (step == Step.TRIAL) pulse(trial);
    }

    private void send(String step) {
        Bundle payload = new Bundle();
        payload.putString("step", step);
        keyboard.sendAppPrivateCommand(trial, COMMAND, payload);
    }

    static void pulse(View target) {
        if (target == null) return;
        android.view.animation.AlphaAnimation cue = new android.view.animation.AlphaAnimation(.45f, 1f);
        cue.setDuration(450);
        cue.setRepeatMode(android.view.animation.Animation.REVERSE);
        cue.setRepeatCount(2);
        target.startAnimation(cue);
    }
}
