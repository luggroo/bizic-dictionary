package biz.tujia.ime;

import android.app.job.JobParameters;
import android.app.job.JobService;
import android.os.Handler;
import android.os.Looper;
import android.system.Os;
import android.util.Base64;
import android.util.Log;
import org.json.JSONObject;

import java.io.*;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.PublicKey;
import java.security.Signature;
import java.security.cert.CertificateFactory;
import java.util.*;
import java.util.concurrent.*;
import java.util.zip.ZipEntry;
import java.util.zip.ZipFile;
import javax.net.ssl.HttpsURLConnection;

public final class ContentUpdateJob extends JobService {
    private static final String GITEE = "https://gitee.com/luggroo/bizic-dictionary/releases/download/language-data-v1/";
    private static final String GITHUB = "https://github.com/luggroo/bizic-dictionary/releases/download/language-data-v1/";
    private static final int MAX_DOWNLOAD = 96 * 1024 * 1024;
    private final ExecutorService worker = Executors.newSingleThreadExecutor();
    private final Map<JobParameters, Future<?>> tasks = new HashMap<>();
    private final Handler main = new Handler(Looper.getMainLooper());

    @Override public boolean onStartJob(JobParameters job) {
        tasks.put(job, worker.submit(() -> {
            boolean failed = false;
            try { refresh(); }
            catch (Exception error) {
                Log.w("ContentUpdates", "Content check failed", error);
                failed = true;
            }
            boolean retry = failed;
            main.post(() -> { if (tasks.remove(job) != null) jobFinished(job, retry); });
        }));
        return true;
    }

    @Override public boolean onStopJob(JobParameters job) {
        Future<?> task = tasks.remove(job);
        if (task != null) task.cancel(true);
        return true;
    }

    @Override public void onDestroy() { worker.shutdownNow(); super.onDestroy(); }

    private static void download(String base, String name, OutputStream out, int limit) throws IOException {
        URL url = new URL(base + name);
        for (int hop = 0; hop < 5; hop++) {
            String host = url.getHost();
            boolean trustedHost = GITEE.equals(base)
                    ? host.equals("gitee.com") || host.endsWith(".gitee.com") || host.equals("giteeusercontent.com") || host.endsWith(".giteeusercontent.com")
                    : host.equals("github.com") || host.endsWith(".githubusercontent.com");
            if (!"https".equals(url.getProtocol()) || url.getUserInfo() != null ||
                    !trustedHost)
                throw new IOException("Unexpected release host");
            HttpsURLConnection http = (HttpsURLConnection) url.openConnection();
            http.setInstanceFollowRedirects(false);
            http.setUseCaches(false);
            http.setConnectTimeout(12000);
            http.setReadTimeout(20000);
            try {
                int status = http.getResponseCode();
                if (status >= 300 && status < 400) {
                    url = new URL(url, http.getHeaderField("Location"));
                    continue;
                }
                if (status != 200) throw new IOException("HTTP " + status);
                try (InputStream in = http.getInputStream()) {
                    byte[] buffer = new byte[32768];
                    int n, count = 0;
                    while ((n = in.read(buffer)) != -1) {
                        count += n;
                        if (count > limit || Thread.currentThread().isInterrupted())
                            throw new IOException("Download exceeds bound or was cancelled");
                        out.write(buffer, 0, n);
                    }
                }
                return;
            } finally { http.disconnect(); }
        }
        throw new IOException("Too many redirects");
    }

    private void refresh() throws Exception {
        boolean mirrorIsCurrent = false;
        try {
            if (refreshFrom(GITEE)) return;
            mirrorIsCurrent = true;
        } catch (Exception failure) {
            if (Thread.currentThread().isInterrupted()) throw failure;
            Log.w("ContentUpdates", "Gitee update unavailable, checking GitHub", failure);
        }
        if (Thread.currentThread().isInterrupted()) return;
        try {
            refreshFrom(GITHUB);
        } catch (Exception failure) {
            if (!mirrorIsCurrent) throw failure;
            Log.w("ContentUpdates", "GitHub check unavailable after a valid Gitee check", failure);
        }
    }

    // A mirror can lag a release. When it has no newer data, also check the origin.
    private boolean refreshFrom(String base) throws Exception {
        String channel = "data-v1-" + ContentChannel.EDITION;
        ByteArrayOutputStream metadata = new ByteArrayOutputStream();
        download(base, channel + ".json", metadata, 8192);
        JSONObject manifest = new JSONObject(metadata.toString("UTF-8"));
        String record = manifest.getString("record");
        String[] fields = record.split(" ", -1);
        if (fields.length != 4 || !channel.equals(fields[0]) || !fields[3].matches("[a-f0-9]{64}"))
            throw new IOException("Incompatible release manifest");
        int version = Integer.parseInt(fields[1]), size = Integer.parseInt(fields[2]);
        if (size <= 0 || size > MAX_DOWNLOAD) throw new IOException("Invalid release size");
        PublicKey key;
        try (InputStream cert = getResources().openRawResource(R.raw.content_publisher)) {
            key = CertificateFactory.getInstance("X.509").generateCertificate(cert).getPublicKey();
        }
        Signature verify = Signature.getInstance(key.getAlgorithm().equals("EC") ? "SHA256withECDSA" : "SHA256withRSA");
        verify.initVerify(key);
        verify.update(record.getBytes(StandardCharsets.US_ASCII));
        if (!verify.verify(Base64.decode(manifest.getString("signature"), Base64.DEFAULT)))
            throw new IOException("Invalid publisher signature");
        if (version <= BuildConfig.CONTENT_REVISION) return false;
        File active = ContentChannel.active(this);
        if (active.exists()) try (ZipFile zip = new ZipFile(active)) {
            if (version <= ContentChannel.version(zip)) return false;
        } catch (IOException corrupt) {
            Log.w("ContentUpdates", "Replacing unreadable saved content", corrupt);
        }
        File temp = File.createTempFile("content-", ".part", getFilesDir());
        try {
            MessageDigest hash = MessageDigest.getInstance("SHA-256");
            try (FileOutputStream file = new FileOutputStream(temp)) {
                download(base, channel + ".zip", new java.security.DigestOutputStream(file, hash), size);
                file.getFD().sync();
            }
            String digest = String.format(Locale.ROOT, "%064x", new java.math.BigInteger(1, hash.digest()));
            if (temp.length() != size || !fields[3].equals(digest)) throw new IOException("Incomplete release");
            try (ZipFile zip = new ZipFile(temp)) {
                if (ContentChannel.version(zip) != version || zip.getEntry("words.tsv") == null
                        || zip.getEntry("northern-words.tsv") == null
                        || (!BuildConfig.KEYBOARD_ONLY && zip.getEntry("learning/prepared/home.json.gz") == null))
                    throw new IOException("Incomplete content archive");
                long expanded = 0;
                Enumeration<? extends ZipEntry> entries = zip.entries();
                while (entries.hasMoreElements()) {
                    ZipEntry entry = entries.nextElement();
                    if (!ContentChannel.allowed(entry.getName()) || entry.getSize() < 0 ||
                            (expanded += entry.getSize()) > 160L * 1024 * 1024)
                        throw new IOException("Invalid content entry");
                }
            }
            if (Thread.currentThread().isInterrupted()) throw new InterruptedIOException();
            Os.rename(temp.getPath(), active.getPath());
            return true;
        } finally { temp.delete(); }
    }
}
