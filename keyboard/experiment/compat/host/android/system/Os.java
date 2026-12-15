package android.system;
import java.io.*;
import java.nio.file.*;

public class Os {
    public static boolean fail;
    public static void rename(String before, String after) throws IOException {
        if (fail) throw new IOException("injected failure before rename");
        Files.move(Path.of(before), Path.of(after), StandardCopyOption.ATOMIC_MOVE);
    }
}
