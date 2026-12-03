package biz.tujia.ime;

import android.content.Context;
import android.content.SharedPreferences;

final class KeyboardSettings {
    private static final String FILE = "keyboard";
    private static final String TONE_MARKS = "spelling_tone_marks";
    private static final String IPA_DIALECTS = "ipa_completion_dialects";
    private static final String CHINESE_REVERSE = "chinese_reverse_lookup";
    private static final String CHINESE_PRONUNCIATION = "chinese_pronunciation";
    private static final String CHINESE_FUZZY_RULES = "chinese_fuzzy_rules";

    enum ChinesePronunciation {
        MANDARIN("普通话"), FUZZY("模糊音"), SOUTHWESTERN("西南官话");

        final String label;

        ChinesePronunciation(String label) { this.label = label; }
    }

    private static final String CRASH_RECORDING = "attach_keyboard_actions";

    static boolean crashRecording(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(FILE, Context.MODE_PRIVATE);
        return prefs.getBoolean(CRASH_RECORDING, false);
    }

    static void setCrashRecording(Context context, boolean enabled) {
        context.getSharedPreferences(FILE, Context.MODE_PRIVATE).edit()
                .putBoolean(CRASH_RECORDING, enabled).apply();
    }

    static boolean personalLearning(Context context) {
        return context.getSharedPreferences(FILE, Context.MODE_PRIVATE)
                .getBoolean("personal_learning", true);
    }

    static void setPersonalLearning(Context context, boolean enabled) {
        context.getSharedPreferences(FILE, Context.MODE_PRIVATE).edit()
                .putBoolean("personal_learning", enabled).apply();
    }

    static boolean chineseReverse(Context context) {
        return context.getSharedPreferences(FILE, Context.MODE_PRIVATE).getBoolean(CHINESE_REVERSE, true);
    }

    static void setChineseReverse(Context context, boolean enabled) {
        context.getSharedPreferences(FILE, Context.MODE_PRIVATE).edit().putBoolean(CHINESE_REVERSE, enabled).apply();
    }

    static ChinesePronunciation chinesePronunciation(Context context) {
        String value = context.getSharedPreferences(FILE, Context.MODE_PRIVATE)
                .getString(CHINESE_PRONUNCIATION, ChinesePronunciation.MANDARIN.name());
        for (ChinesePronunciation choice : ChinesePronunciation.values()) {
            if (choice.name().equals(value)) return choice;
        }
        return ChinesePronunciation.MANDARIN;
    }

    static void setChinesePronunciation(Context context, ChinesePronunciation pronunciation) {
        context.getSharedPreferences(FILE, Context.MODE_PRIVATE).edit()
                .putString(CHINESE_PRONUNCIATION, pronunciation.name()).apply();
    }

    static int chineseFuzzyRules(Context context) {
        return context.getSharedPreferences(FILE, Context.MODE_PRIVATE).getInt(CHINESE_FUZZY_RULES, 1) & 255;
    }

    static void setChineseFuzzyRules(Context context, int mask) {
        context.getSharedPreferences(FILE, Context.MODE_PRIVATE).edit().putInt(CHINESE_FUZZY_RULES, mask).apply();
    }

    static int chineseInputFlags(Context context) {
        switch (chinesePronunciation(context)) {
            case FUZZY: return CandidateEngine.CHINESE_FUZZY | chineseFuzzyRules(context);
            case SOUTHWESTERN: return CandidateEngine.CHINESE_SOUTHWESTERN;
            default: return 0;
        }
    }

    private KeyboardSettings() { }

    static CandidateEngine.Orthography spelling(Context context) {
        boolean marked = context.getSharedPreferences(FILE, Context.MODE_PRIVATE)
                .getBoolean(TONE_MARKS, true);
        return marked ? CandidateEngine.Orthography.DIACRITIC : CandidateEngine.Orthography.YE;
    }

    static int typingMode(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(FILE, Context.MODE_PRIVATE);
        int saved = prefs.getInt("typing_mode", prefs.getInt("mode", TujiaIme.SPELL));
        return saved == TujiaIme.HAN ? TujiaIme.HAN : TujiaIme.SPELL;
    }

    static OutputForm typingOutput(Context context) {
        return OutputForm.current(typingMode(context) == TujiaIme.HAN, spelling(context));
    }

    static void setTypingOutput(Context context, OutputForm form) {
        int typing = form == OutputForm.HAN ? TujiaIme.HAN : TujiaIme.SPELL;
        SharedPreferences.Editor edit = context.getSharedPreferences(FILE, Context.MODE_PRIVATE).edit()
                .putInt("typing_mode", typing);
        if (form.spelling != null) edit.putBoolean(TONE_MARKS, form == OutputForm.MARKED);
        edit.apply();
    }

    static int ipaDialects(Context context) {
        return context.getSharedPreferences(FILE, Context.MODE_PRIVATE)
                .getInt(IPA_DIALECTS, IpaKeyboard.NORTH) & IpaKeyboard.ALL_DIALECTS;
    }

    static void setIpaDialects(Context context, int dialects) {
        context.getSharedPreferences(FILE, Context.MODE_PRIVATE).edit()
                .putInt(IPA_DIALECTS, dialects).apply();
    }
}
