package android.content;

import java.io.*;
import java.nio.file.*;
import java.util.zip.ZipFile;
import java.util.*;

public class Context {
    public static final int MODE_PRIVATE = 0;
    public ZipFile apk;
    public Path certificate;
    public File files;
    private final Map<String, SharedPreferences> stores = new HashMap<>();

    public File getFilesDir() { return files; }
    public Context getApplicationContext() { return this; }
    public Context getAssets() { return this; }
    public Context getResources() { return this; }
    public InputStream open(String name) throws IOException {
        return apk.getInputStream(apk.getEntry("assets/" + name));
    }
    public InputStream openRawResource(int id) throws IOException { return Files.newInputStream(certificate); }
    public SharedPreferences getSharedPreferences(String name, int mode) {
        return stores.computeIfAbsent(name, k -> new SharedPreferences());
    }
    public <T> T getSystemService(Class<T> type) { throw new AssertionError(type); }
}
