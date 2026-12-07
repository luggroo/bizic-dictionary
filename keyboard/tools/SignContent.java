import java.nio.file.*;
import java.nio.charset.StandardCharsets;
import java.security.*;
import java.util.*;

/** Trusted release runner. Use the existing Android release key without exporting it. */
class SignContent {
    public static void main(String[] args) throws Exception {
        var archive = Path.of(args[1]);
        var channel = archive.getFileName().toString().replaceFirst("\\.zip$", "");
        var store = KeyStore.getInstance(new java.io.File(args[0]), System.getenv("ANDROID_STORE_PASSWORD").toCharArray());
        var alias = System.getenv("ANDROID_KEY_ALIAS");
        if (!MessageDigest.isEqual(store.getCertificate(alias).getEncoded(), Files.readAllBytes(Path.of(args[3]))))
            throw new GeneralSecurityException("Signing identity does not match the Android content publisher");
        var key = (PrivateKey) store.getKey(alias, System.getenv("ANDROID_KEY_PASSWORD").toCharArray());
        var digest = MessageDigest.getInstance("SHA-256").digest(Files.readAllBytes(archive));
        var record = String.join(" ", channel, args[2], Long.toString(Files.size(archive)), HexFormat.of().formatHex(digest));
        var signer = Signature.getInstance(key.getAlgorithm().equals("EC") ? "SHA256withECDSA" : "SHA256withRSA");
        signer.initSign(key);
        signer.update(record.getBytes(StandardCharsets.US_ASCII));
        var signature = Base64.getEncoder().encodeToString(signer.sign());
        Files.writeString(archive.resolveSibling(channel + ".json"),
                "{\"record\":\"" + record + "\",\"signature\":\"" + signature + "\"}\n");
    }
}
