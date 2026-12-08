package biz.tujia.ime;

import java.io.*;

/** Counterpart to tools/content_delta.py. Only called after verifying the patch. */
final class ContentDelta {
    static void apply(File active, File patch, int base, int size, OutputStream out) throws IOException {
        try (RandomAccessFile old = new RandomAccessFile(active, "r");
             DataInputStream in = new DataInputStream(new BufferedInputStream(new FileInputStream(patch)))) {
            if (in.readInt() != base) throw new IOException("Wrong delta base");
            byte[] buffer = new byte[32768];
            int remaining = size;
            while (remaining > 0) {
                int offset = in.readInt(), count = in.readInt();
                if (offset < -1 || count <= 0 || count > remaining)
                    throw new IOException("Invalid delta range");
                if (offset >= 0) old.seek(offset);
                remaining -= count;
                while (count > 0) {
                    if (Thread.currentThread().isInterrupted()) throw new InterruptedIOException();
                    int n = Math.min(buffer.length, count);
                    if (offset == -1) in.readFully(buffer, 0, n);
                    else old.readFully(buffer, 0, n);
                    out.write(buffer, 0, n);
                    count -= n;
                }
            }
            if (in.read() != -1) throw new IOException("Trailing delta bytes");
        }
    }
}
