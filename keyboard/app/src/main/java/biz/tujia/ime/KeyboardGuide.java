package biz.tujia.ime;

import android.animation.Animator;
import android.animation.AnimatorListenerAdapter;
import android.animation.ObjectAnimator;
import android.content.Context;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.LayerDrawable;
import android.graphics.Rect;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.view.inputmethod.InputMethodManager;
import android.widget.Button;
import android.widget.EditText;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

/** A coach bar in the existing setup activity. The trial editor remains the IME target. */
final class KeyboardGuide {
    enum Step { ENABLE, SELECT, TRIAL, PINYIN, OUTPUT, DETAIL, HAND, IPA, DIALECTS, LOOKUP, FUZZY }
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
    private int firstStep;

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
        SettingsText.OPTION.apply(demo);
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
        ImeStatus status = ImeStatus.read(trial.getContext());
        firstStep = (status.selected ? Step.TRIAL : status.enabled ? Step.SELECT : Step.ENABLE).ordinal();
        restore(firstStep);
        keyboard.restartInput(trial);
    }

    void save(Bundle out) {
        out.putInt("guide_step", index);
        out.putInt("guide_first", firstStep);
        out.putString("guide_original", originalText);
        out.putInt("guide_start", originalStart);
        out.putInt("guide_end", originalEnd);
    }

    void resume(Bundle state) {
        firstStep = state.getInt("guide_first", 0);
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
        int count = Step.values().length - firstStep - (Handwriting.ENABLED ? 0 : 1);
        int number = index + 1 - firstStep - (!Handwriting.ENABLED && index > Step.HAND.ordinal() ? 1 : 0);
        bar.setVisibility(View.VISIBLE);
        instruction.setText(number + "/" + count + "   " + steps[index]);
        next.setText(strings.getText(step == Step.FUZZY ? R.string.setup_done : R.string.guide_next));
        String[] frames = strings.getResources().getStringArray(R.array.keyboard_guide_motion)[index].split("\\|");
        demo.setText(frames[0]);
        for (int i = 1; i < frames.length; i++) {
            String frame = frames[i];
            demo.postDelayed(() -> {
                if (index == position && bar.isAttachedToWindow()) { demo.setText(frame); }
            }, i * (step == Step.OUTPUT ? 1100L : 620L));
        }
        if (step == Step.ENABLE || step == Step.SELECT) {
            View target = enable.isShown() ? enable : select;
            target.requestRectangleOnScreen(new Rect(0, 0, target.getWidth(), target.getHeight()), true);
            pulse(target);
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

    void revealFuzzy(ScrollView scroll, View target) {
        int[] guidePosition = new int[2];
        int[] targetPosition = new int[2];
        bar.getLocationInWindow(guidePosition);
        target.getLocationInWindow(targetPosition);
        int gap = Math.round(8 * target.getResources().getDisplayMetrics().density);
        scroll.scrollBy(0, targetPosition[1] - guidePosition[1] - bar.getHeight() - gap);
        pulse(target);
    }

    static void pulse(View target) {
        if (target == null || target.getWidth() == 0 || target.getHeight() == 0
                || target.getTag(R.id.guide_glow) != null) return;
        float density = target.getResources().getDisplayMetrics().density;
        int inset = Math.max(1, Math.round(2 * density));
        GradientDrawable halo = new GradientDrawable();
        halo.setCornerRadius(10 * density);
        halo.setColor(0x164788ff);
        halo.setStroke(2 * inset, 0x704788ff);
        GradientDrawable ring = new GradientDrawable();
        ring.setCornerRadius(8 * density);
        ring.setColor(android.graphics.Color.TRANSPARENT);
        ring.setStroke(inset, 0xff387dde);
        LayerDrawable glow = new LayerDrawable(new android.graphics.drawable.Drawable[]{halo, ring});
        glow.setLayerInset(1, inset, inset, inset, inset);
        glow.setBounds(0, 0, target.getWidth(), target.getHeight());
        target.getOverlay().add(glow);
        target.setTag(R.id.guide_glow, glow);
        Runnable remove = () -> {
            target.getOverlay().remove(glow);
            target.setTag(R.id.guide_glow, null);
        };
        if (android.provider.Settings.Global.getFloat(target.getContext().getContentResolver(),
                android.provider.Settings.Global.ANIMATOR_DURATION_SCALE, 1f) <= 0f) {
            target.postDelayed(remove, 1000);
            return;
        }
        ObjectAnimator animation = ObjectAnimator.ofInt(glow, "alpha", 80, 245, 130, 225, 0);
        animation.setDuration(1450);
        animation.addListener(new AnimatorListenerAdapter() {
            @Override public void onAnimationEnd(Animator ignored) { remove.run(); }
        });
        animation.start();
    }
}
