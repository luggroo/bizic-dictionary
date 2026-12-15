package biz.tujia.ime;

import java.io.*;
import java.nio.file.*;
import static biz.tujia.ime.CandidateEngine.*;

/** Replay only the former nonempty menus which are empty under the Mixed contract. */
class ArchiveTyping {
    public static void main(String[] args) throws IOException {
        if (!NativeCore.SESSION) throw new AssertionError("Session expected");
        Path root = Path.of(args[0]);
        var options = new ChineseInputOptions(true, false, 0, new int[0]);
        try (var engine = new CandidateEngine(
                new SequenceInputStream(Files.newInputStream(root.resolve("words.tsv")),
                                        Files.newInputStream(root.resolve("northern-words.tsv"))),
                Files.newInputStream(root.resolve("ngrams.tsv")),
                Files.newInputStream(root.resolve("syllable_bigrams.tsv")),
                Files.newInputStream(root.resolve("syllable_senses.tsv")),
                null, Files.newInputStream(root.resolve("handwriting-ipa.tsv")),
                null, Files.newInputStream(root.resolve("gloss-pinyin.tsv")))) {
            int total = 0, nonempty = 0, shortEdit = 0;
            BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
            for (String line; (line = in.readLine()) != null;) {
                String[] fields = line.split(" ");
                Orthography style = fields[0].equals("bizic_ye") ? Orthography.YE : Orthography.DIACRITIC;
                String input = fields[1];
                var menu = engine.typingMatches(input, Mode.PINYIN, style, "", options);
                total++;
                if (menu.isEmpty()) {
                    System.out.println("Still empty in Android JNI " + line);
                    continue;
                }
                nonempty++;
                if (menu.stream().anyMatch(c -> c.consumed > 0 && c.consumed < input.length())) shortEdit++;
            }
            System.out.println("Host Session JNI: nonempty " + nonempty + "/" + total + ", shorter edit " + shortEdit);
            if (nonempty != total) throw new AssertionError("Lost Android candidates");
        }
    }
}
