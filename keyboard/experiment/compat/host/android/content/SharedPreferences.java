package android.content;

import java.util.*;

public final class SharedPreferences {
    private final Map<String, Object> data = new HashMap<>();
    public interface OnSharedPreferenceChangeListener {
        void onSharedPreferenceChanged(SharedPreferences store, String key);
    }
    public void registerOnSharedPreferenceChangeListener(OnSharedPreferenceChangeListener listener) {}
    public Map<String, ?> getAll() { return Map.copyOf(data); }
    public boolean contains(String key) { return data.containsKey(key); }
    public boolean getBoolean(String key, boolean fallback) { return (boolean)data.getOrDefault(key, fallback); }
    public SharedPreferences edit() { return this; }
    public SharedPreferences putInt(String key, int value) { data.put(key, value); return this; }
    public SharedPreferences putBoolean(String key, boolean value) { data.put(key, value); return this; }
    public void apply() {}
}
