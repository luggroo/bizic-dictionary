package biz.tujia.ime;

import android.system.Os;
import java.io.*;
import java.net.*;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.*;
import java.util.zip.ZipFile;
import org.json.JSONObject;

import static biz.tujia.ime.ContentDeltaTest.require;

/** Real Android content code, private temp files, local HTTP and Android service doubles. */
public class HostUpdate {
    private enum Mode { GOOD, OFFLINE, MIRROR_DOWN, BAD_SIGNATURE, BAD_PAYLOAD, BAD_PATCH, RENAME_FAIL }

    private final ContentUpdateJob job = new ContentUpdateJob();
    private final List<String> requests = new ArrayList<>();
    private CountDownLatch scheduled;
    private Path channel;
    private Mode mode;

    private class Response extends ContentDeltaTest.Response {
        Response(URL url) { super(url); }
        public int getResponseCode() {
            try { scheduled.await(); }
            catch (InterruptedException e) { throw new AssertionError(e); }
            String host = url.getHost();
            String name = Path.of(url.getPath()).getFileName().toString();
            require(name.startsWith("data-v1-keyboard-typing."), name);
            requests.add(host + name.substring(name.lastIndexOf('.')));
            return mode == Mode.OFFLINE || (mode == Mode.MIRROR_DOWN && host.equals("gitee.com")) ? 503 : 200;
        }
        public InputStream getInputStream() throws IOException {
            String name = Path.of(url.getPath()).getFileName().toString();
            byte[] body = Files.readAllBytes(channel.resolve(name));
            if (name.endsWith(".json")) {
                if (mode == Mode.BAD_SIGNATURE) {
                    JSONObject json = new JSONObject(new String(body, java.nio.charset.StandardCharsets.UTF_8));
                    byte[] sig = Base64.getDecoder().decode(json.getString("signature"));
                    sig[0] ^= 1;
                    json.put("signature", Base64.getEncoder().encodeToString(sig));
                    body = json.toString().getBytes(java.nio.charset.StandardCharsets.UTF_8);
                }
            } else if (mode == Mode.BAD_PAYLOAD || (mode == Mode.BAD_PATCH && name.endsWith(".delta"))) {
                body[0] ^= 1;
            }
            return new ByteArrayInputStream(body);
        }
    }

    private void refresh(Path from, Path cert, Mode scenario, boolean retry, String... expected) throws Exception {
        channel = from;
        job.certificate = cert;
        mode = scenario;
        Os.fail = mode == Mode.RENAME_FAIL;
        requests.clear();
        scheduled = new CountDownLatch(1);
        job.result = new CompletableFuture<>();
        require(job.onStartJob(null), "Job did not start");
        scheduled.countDown();
        require(job.result.get(60, TimeUnit.SECONDS) == retry, "Unexpected retry " + scenario + requests);
        require(requests.equals(List.of(expected)), scenario + " " + requests);
        if (!retry) require(ContentProgress.read(job.files) == null, "Stale update progress");
    }

    private void checkInstalled(Path installed, Path expected) throws Exception {
        require(Files.mismatch(installed, expected) == -1, "Wrong installed bytes " + mode);
        // Start a fresh reader process without changing how the app selects its data.
        var field = ContentChannel.class.getDeclaredField("current");
        field.setAccessible(true);
        field.set(null, null);
        ContentAssets reader = ContentChannel.assets(job);
        try (ZipFile zip = new ZipFile(expected.toFile())) {
            for (var item : Collections.list(zip.entries())) {
                try (var actual = reader.open(item.getName()); var want = zip.getInputStream(item)) {
                    require(Arrays.equals(actual.readAllBytes(), want.readAllBytes()), item.getName());
                }
            }
        }
    }

    private void test(String[] args) throws Exception {
        Path target = Path.of(args[1]), channel = target.getParent();
        job.files = Files.createDirectory(Path.of(args[2])).toFile();
        Path testCert = Path.of(args[3]);
        Path officialCert = Path.of(args[4]);
        Path published = args.length > 5 ? Path.of(args[5]) : null;
        Path active = ContentChannel.active(job).toPath();
        URL.setURLStreamHandlerFactory(protocol -> protocol.equals("https") ? new URLStreamHandler() {
            protected URLConnection openConnection(URL url) { return new Response(url); }
        } : null);
        try (ZipFile apk = new ZipFile(args[0])) {
            job.apk = apk;
            var words = job.getSharedPreferences("user_dictionary", 0);
            words.edit().putInt("IPA\ttʰi⁵⁵ma⁵⁵", 3).putInt("YE\tbifzixkar", 2)
                    .putInt("DIACRITIC\tbízīkǎ", 1).apply();
            var usage = job.getSharedPreferences("ending-frequency", 0);
            usage.edit().putInt("w684//lie", 5).apply();
            var snapshot = words.getAll();
            var history = usage.getAll();

            ContentAssets original = ContentChannel.assets(job);
            refresh(channel, testCert, Mode.OFFLINE, true, "gitee.com.json", "github.com.json");
            require(!Files.exists(active), "Offline first launch created a saved ZIP");
            if (args.length > 6 && BuildConfig.CONTENT_REVISION == 764) {
                Files.copy(Path.of(args[6]), active);
                refresh(published, officialCert, Mode.GOOD, false, "gitee.com.json", "gitee.com.delta");
                checkInstalled(active, published.resolve(target.getFileName()));
                Files.delete(active);
                System.out.println("Verified published 786 -> 789 patch from active ZIP");
            }
            boolean upgrade = published != null && BuildConfig.CONTENT_REVISION < 789;
            if (upgrade) {
                // The actual 789 manifest offers a patch for 786 only.
                refresh(published, officialCert, Mode.GOOD, false, "gitee.com.json", "gitee.com.zip");
                checkInstalled(active, published.resolve(target.getFileName()));
            } else {
                if (published != null) refresh(published, officialCert, Mode.GOOD, false, "gitee.com.json");
                try (InputStream zip = job.open(BundledContent.ZIP)) { Files.copy(zip, active); }
            }
            Path backup = active.resolveSibling("old.zip");
            Files.copy(active, backup);
            for (Mode fault : List.of(Mode.OFFLINE, Mode.BAD_SIGNATURE)) {
                refresh(channel, testCert, fault, true, "gitee.com.json", "github.com.json");
                checkInstalled(active, backup);
            }
            for (Mode fault : List.of(Mode.BAD_PAYLOAD, Mode.RENAME_FAIL)) {
                List<String> expected = new ArrayList<>();
                for (String host : List.of("gitee.com", "github.com")) {
                    expected.add(host + ".json");
                    if (!upgrade) expected.add(host + ".delta");
                    if (upgrade || fault == Mode.BAD_PAYLOAD) expected.add(host + ".zip");
                }
                refresh(channel, testCert, fault, true, expected.toArray(String[]::new));
                checkInstalled(active, backup);
            }
            // Recreate first launch from the signed APK for each failure injection.
            Files.delete(active);
            refresh(channel, testCert, Mode.MIRROR_DOWN, false,
                    "gitee.com.json", "github.com.json", "github.com.delta");
            checkInstalled(active, target);
            Files.delete(active);
            refresh(channel, testCert, Mode.BAD_PATCH, false, "gitee.com.json", "gitee.com.delta", "gitee.com.zip");
            checkInstalled(active, target);
            refresh(channel, testCert, Mode.GOOD, false, "gitee.com.json");
            if (published != null) refresh(published, officialCert, Mode.GOOD, false, "gitee.com.json");
            checkInstalled(active, target);
            try (var version = original.open("version")) {
                require(Integer.parseInt(new String(version.readAllBytes())) == BuildConfig.CONTENT_REVISION,
                        "Already loaded reader changed underneath a session");
            }

            require(words.getAll().equals(snapshot) && usage.getAll().equals(history), "Lost user data");
            if (Boolean.getBoolean("phase2")) {
                require(Class.forName("biz.tujia.ime.NativeCore").getDeclaredField("SESSION").getBoolean(null),
                        "Expected a Session JNI build");
            }
            UserDictionary dict = new UserDictionary(job);
            require(dict.completions(UserDictionary.Form.IPA, "tʰ").equals(List.of("tʰi⁵⁵ma⁵⁵")), "IPA");
            require(dict.contains(UserDictionary.Form.YE, "bifzixkar"), "Ye");
            require(!dict.contains(UserDictionary.Form.DIACRITIC, "bízīkǎ"), "One use");
            dict.register(UserDictionary.Form.DIACRITIC, "bízīkǎ");
            require(new UserDictionary(job).contains(UserDictionary.Form.DIACRITIC, "bízīkǎ"), "Lost count");
            System.out.println("Passed update job, offline, rollback, preferences, revision "
                    + BuildConfig.CONTENT_REVISION + ", public manifest=" + (published != null));
        } finally {
            job.onDestroy();
        }
    }

    public static void main(String[] args) throws Exception { new HostUpdate().test(args); }
}

class BuildConfig {
    static final int CONTENT_REVISION = Integer.getInteger("revision");
    static final boolean KEYBOARD_ONLY = true;
}
class Handwriting { static final boolean ENABLED = false; }
class R { static class raw { static final int content_publisher = 1; } }
