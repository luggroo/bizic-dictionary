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
    private static final String CHINESE_MANDARIN = "chinese_mandarin";
    private static final String CHINESE_SOUTHWESTERN = "chinese_southwestern";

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

    static ChineseInputOptions chineseInputOptions(Context context) {
        SharedPreferences prefs = context.getSharedPreferences(FILE, Context.MODE_PRIVATE);
        ChineseInputConfig config = ChineseInputConfig.get(context);
        if (prefs.contains(CHINESE_MANDARIN) && prefs.contains(CHINESE_SOUTHWESTERN)) {
            return new ChineseInputOptions(prefs.getBoolean(CHINESE_MANDARIN, true),
                    prefs.getBoolean(CHINESE_SOUTHWESTERN, true), prefs.getInt(CHINESE_FUZZY_RULES, 0), config.masks);
        }
        return ChineseInputOptions.fromLegacy(prefs.getString(CHINESE_PRONUNCIATION, null),
                prefs.getInt(CHINESE_FUZZY_RULES, 1), config.defaults);
    }

    static void setChineseInputOptions(Context context, ChineseInputOptions options) {
        context.getSharedPreferences(FILE, Context.MODE_PRIVATE).edit()
                .putBoolean(CHINESE_MANDARIN, options.mandarin)
                .putBoolean(CHINESE_SOUTHWESTERN, options.southwestern)
                .putInt(CHINESE_FUZZY_RULES, options.fuzzyRules).apply();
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
