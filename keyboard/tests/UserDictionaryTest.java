package biz.tujia.ime;

import android.content.SharedPreferences;
import biz.tujia.ime.UserDictionary.Form;
import java.lang.reflect.Proxy;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;

/** Exercise the real Android key format with an in-memory SharedPreferences test double. */
public final class UserDictionaryTest {
    private static void check(boolean pass, String message) {
        if (!pass) throw new AssertionError(message);
    }

    public static void main(String[] args) {
        Map<String, Object> data = new HashMap<>();
        data.put("YE\tnga", 300); // exact input must not reappear as a completion
        data.put("YE\tngaf", 1);
        data.put("YE\tngav", 2);
        data.put("YE\tngax", Integer.MAX_VALUE);
        data.put("IPA\tŋa³⁵", 3);
        data.put("DIACRITIC\tngá", 5);
        data.put("YE\tngar", "not a count");
        ClassLoader loader = UserDictionaryTest.class.getClassLoader();
        SharedPreferences.Editor editor = (SharedPreferences.Editor) Proxy.newProxyInstance(loader,
                new Class<?>[]{SharedPreferences.Editor.class}, (self, method, params) -> {
                    switch (method.getName()) {
                        case "putInt": data.put((String) params[0], params[1]); return self;
                        case "apply": return null;
                        default: throw new AssertionError(method.getName());
                    }
                });
        SharedPreferences preferences = (SharedPreferences) Proxy.newProxyInstance(loader,
                new Class<?>[]{SharedPreferences.class}, (self, method, params) -> {
                    switch (method.getName()) {
                        case "getAll": return new HashMap<>(data);
                        case "registerOnSharedPreferenceChangeListener": return null;
                        case "edit": return editor;
                        default: throw new AssertionError(method.getName());
                    }
                });
        UserDictionary first = new UserDictionary(preferences);
        check(first.completions(Form.YE, "nga").equals(Arrays.asList("ngax", "ngav")), "Existing words");
        first.register(Form.YE, "ngaf");
        first.register(Form.YE, "ngax");
        check(data.get("YE\tngaf").equals(2) && data.get("YE\tngax").equals(Integer.MAX_VALUE), "Persist counts");
        UserDictionary reopened = new UserDictionary(preferences);
        check(reopened.completions(Form.YE, "nga").equals(Arrays.asList("ngax", "ngaf", "ngav")),
                "Reopen with stable ties and no duplicate of the exact prefix");
        check(reopened.completions(Form.IPA, "ŋ").equals(Collections.singletonList("ŋa³⁵")), "IPA namespace");
        check(reopened.completions(Form.DIACRITIC, "ng").equals(Collections.singletonList("ngá")), "Marked namespace");
        System.out.println("Personal word storage and prefix ranking passed (session=" + NativeCore.SESSION + ")");
    }
}
