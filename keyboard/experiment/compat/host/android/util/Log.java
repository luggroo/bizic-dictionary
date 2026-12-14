package android.util;
public class Log {
    public static void i(String tag, String msg) {}
    public static void w(String tag, String msg, Throwable error) {
        if (Boolean.getBoolean("verbose")) System.err.println(msg + " " + error);
    }
    public static void e(String tag, String msg, Throwable error) { throw new AssertionError(msg, error); }
}
