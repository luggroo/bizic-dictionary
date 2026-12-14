package biz.tujia.ime;

import biz.tujia.ime.CandidateEngine.Candidate;
import biz.tujia.ime.CandidateEngine.Mode;
import biz.tujia.ime.CandidateEngine.Orthography;
import java.io.SequenceInputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.text.Normalizer;
import java.util.Arrays;
import java.util.List;
import java.util.Set;
import java.util.TreeSet;

/** Exercise the actual debug switch and the same candidate route used by the IME. */
public final class SessionBridgeTest {
    private static void check(boolean pass, String message) {
        if (!pass) throw new AssertionError(message);
    }

    private static Candidate find(List<Candidate> rows, String text, String id) {
        return rows.stream().filter(c -> c.text.equals(text) && c.lexemeIds.equals(id))
            .findFirst().orElseThrow(() -> new AssertionError(text + " missing for " + id));
    }

    // The project's reviewed plain-Han loans are explicitly tagged in words.tsv.
    // Compare the spelling action with the first mixed result without loading a second engine.
    private static void reviewedLoans(CandidateEngine engine, Path words, ChineseInputOptions mixed)
            throws java.io.IOException {
        Set<String> keys = new TreeSet<>();
        for (String line : Files.readAllLines(words)) {
            if (!line.endsWith("\tplainHanLoan")) continue;
            String[] fields = line.split("\t", 4);
            for (int i = 1; i <= 2; i++) if (fields[i].matches("[a-z]+")) keys.add(fields[i]);
        }
        int reviewed = 0;
        for (String key : keys) {
            Candidate spelling = engine.lookup(key, Mode.HAN).get(0);
            if (!spelling.plainHanLoan) continue;
            Candidate first = engine.typingMatches(key, Mode.HAN, Orthography.YE, "", mixed).get(0);
            check(first.plainHanLoan && !first.chineseReverse && first.text.equals(spelling.text)
                    && first.lexemeIds.equals(spelling.lexemeIds) && first.consumed == spelling.consumed,
                    "Mixed input displaced reviewed loan for " + key + ": " + spelling.text + " -> " + first.text);
            reviewed++;
        }
        check(keys.size() >= 141 && reviewed >= 111, "Reviewed loan corpus shrank");
        System.out.printf("Han reviewed first choices preserved: %d (%d keys inspected)%n", reviewed, keys.size());
    }

    private static void physicalIpa(CandidateEngine engine, Path path, int minimum) throws java.io.IOException {
        if (!NativeCore.SESSION) {
            check(engine.physicalIpa(null, 'n') == null, "Legacy hardware IPA must pass through");
            return;
        }
        int n = 0, keys = 0;
        for (String line : Files.readAllLines(path)) {
            String[] test = line.split("\t");
            CandidateEngine.PhysicalIpa state = null;
            for (char c : test[0].toCharArray()) {
                int key = c == '<' ? 8 : c == '>' ? 9 : c == ']' ? -2 : c == '[' ? -1 : c;
                state = engine.physicalIpa(state, key);
                check(state != null, "Unexpected physical IPA pass-through " + test[0] + " at " + c);
            }
            keys += test[0].length();
            check(state != null && Normalizer.normalize(state.text, Normalizer.Form.NFD)
                    .equals(Normalizer.normalize(test[1], Normalizer.Form.NFD)), "Physical IPA " + test[0] + " expected "
                    + test[1] + ", got " + (state == null ? "null" : state.text));
            n++;
        }
        check(engine.physicalIpa(null, 8) == null && engine.physicalIpa(null, 9) == null
                && engine.physicalIpa(null, ' ') == null && engine.physicalIpa(null, '³') == null,
                "Do not consume unrelated editor keys");
        CandidateEngine.PhysicalIpa initial = engine.physicalIpa(null, 'n');
        check(engine.physicalIpa(initial, 8).raw.isEmpty(), "Last raw key is removable");
        check(n >= minimum, "Missing IPA cases in " + path.getFileName());
        System.out.println("Android JNI physical IPA passed " + n + " traces / " + keys + " keys");
    }

    private static void endingActions() {
        // Compare order before the per-device frequency adjustment, including
        // the two tones with a single marked variant and the modal shortcuts.
        for (String chain : new String[]{"", "bo", "bo-la", "ji", "mo", "xi", "lie", "la", "ji-liao"}) {
            for (String prefix : new String[]{"", "l", "la", "b", "li", "ni", "niex", "do", "def", "m", "t", "z", "?"}) {
                for (boolean ye : new boolean[]{true, false}) {
                    VerbEndings.Option[] expected = VerbEndings.legacyOptions(chain, prefix, ye);
                    VerbEndings.Option[] actual = VerbEndings.options(chain, prefix, ye);
                    String witness = chain + "/" + prefix + "/" + ye;
                    check(actual.length == expected.length, "Missing ending actions " + witness);
                    for (int i = 0; i < actual.length; i++) {
                        VerbEndings.Option a = actual[i], b = expected[i];
                        check(a.base.equals(b.base) && a.gloss.equals(b.gloss) && a.form.equals(b.form)
                                && a.separator.equals(b.separator) && a.order == b.order && a.modal == b.modal,
                                "Ending action " + i + " differs for " + witness);
                    }
                }
            }
        }
    }

    // These are ungrouped Android candidates. The UI can combine homonyms
    // and move a verbatim draft ahead of dictionary results.
    private static void audit(CandidateEngine engine, Path file, boolean regressions) throws java.io.IOException {
        ChineseInputOptions options = new ChineseInputOptions(true, true, 255, new int[0]);
        int n = 0, first = 0, topSix = 0, total = 0, idFirst = 0, idSix = 0, ids = 0;
        for (String line : Files.readAllLines(file)) {
            String[] row = line.split("\t");
            if (row[0].equals("key") && row[1].equals("target")) continue;
            List<Candidate> menu = engine.typingMatches(row[0], Mode.PINYIN, Orthography.DIACRITIC, "", options);
            int rank = 0, source = 0;
            for (int i = 0; i < menu.size(); ++i) {
                Candidate c = menu.get(i);
                if (!c.text.equals(row[1]) || c.consumed != row[0].length()) continue;
                if (rank == 0) rank = i + 1;
                if (c.lexemeIds.equals(row[2])) { source = i + 1; break; }
            }
            if (regressions && NativeCore.SESSION) {
                check(rank > 0 && rank <= Integer.parseInt(row[3]) && source > 0,
                        "Mobile regression " + row[0] + "/" + row[2] + " rank=" + rank + " id=" + source);
            }
            n++;
            if (rank == 1) first++;
            if (rank > 0 && rank <= 6) topSix++;
            if (rank > 0) total++;
            if (source == 1) idFirst++;
            if (source > 0 && source <= 6) idSix++;
            if (source > 0) ids++;
        }
        if (regressions) check(n == 32, "All historical regression targets must be present");
        System.out.printf("Host JNI session=%s n=%d form=%d/%d/%d ID=%d/%d/%d%n",
                NativeCore.SESSION, n, first, topSix, total, idFirst, idSix, ids);
    }

    // Host-only timing. This includes completion, native lookup and JNI marshalling,
    // excluding Android's editor, preference reads, layout and frame scheduling.
    private static void benchmark(CandidateEngine engine, ChineseInputOptions options, long loadNs)
            throws java.io.IOException {
        long first = System.nanoTime();
        List<Candidate> initial = engine.typingMatches("ngaf", Mode.PINYIN, Orthography.DIACRITIC, "w309", options);
        long firstNs = System.nanoTime() - first;
        check(!initial.isEmpty(), "The first query must return candidates");
        System.out.printf("Host JNI lexicon=%dns firstCandidate=%dns%n", loadNs, firstNs);
        String[] input = {"ngaf", "ga", "gaf", "gaf-bo-la", "chifan", "chirou", "chidongxi",
                "gahu", "mairou", "xiexin", "ngafyer", "qihuan", "bifzixkar", "bánrīcāi"};
        int keys = Arrays.stream(input).mapToInt(String::length).sum();
        long[] ns = new long[10 * keys];
        int n = 0;
        for (int pass = -3; pass < 10; pass++) for (String word : input) for (int i = 1; i <= word.length(); i++) {
            String prefix = word.substring(0, i);
            long start = System.nanoTime();
            engine.spellingCompletions(prefix, "w309", Mode.PINYIN, Orthography.DIACRITIC);
            engine.typingMatches(prefix, Mode.PINYIN, Orthography.DIACRITIC, "w309", options);
            if (pass >= 0) ns[n++] = System.nanoTime() - start;
        }
        Arrays.sort(ns);
        System.out.printf("Host JNI session=%s n=%d P50=%dns P95=%dns P99=%dns%n",
                NativeCore.SESSION, n, ns[(n+1)/2-1], ns[(95*n+99)/100-1], ns[(99*n+99)/100-1]);
        Path memory = Paths.get("/proc/self/smaps_rollup");
        if (Files.isReadable(memory)) {
            for (String line : Files.readAllLines(memory)) {
                if (line.startsWith("Rss:") || line.startsWith("Pss:")) System.out.println(line);
            }
        }
    }

    public static void main(String[] args) throws Exception {
        Path dir = Paths.get(args[0]);
        boolean enabled = "1".equals(args[1]);
        check(NativeCore.SESSION == enabled, "JNI build switch did not take effect");
        ChineseInputOptions mandarin = new ChineseInputOptions(true, false, 0, new int[0]);
        Orthography marked = Orthography.DIACRITIC;
        long start = System.nanoTime();
        try (CandidateEngine engine = new CandidateEngine(new SequenceInputStream(
                    Files.newInputStream(dir.resolve("words.tsv")), Files.newInputStream(dir.resolve("northern-words.tsv"))),
                    Files.newInputStream(dir.resolve("ngrams.tsv")), null, null,
                    Files.newInputStream(dir.resolve("handwriting-readings.tsv")), null, null,
                    Files.newInputStream(args.length > 2 ? Paths.get(args[2]) : dir.resolve("gloss-pinyin.tsv")))) {
            if (Boolean.getBoolean("bizic.benchmark")) {
                benchmark(engine, mandarin, System.nanoTime() - start);
                return;
            }
            audit(engine, Paths.get("shared/tests/plain-ranking.tsv"), true);
            if (System.getProperty("bizic.audit") != null) {
                audit(engine, Paths.get(System.getProperty("bizic.audit")), false);
                return;
            }
            physicalIpa(engine, Paths.get("rime/ipa-typing.tsv"), 42);
            if (args.length > 3) physicalIpa(engine, Paths.get(args[3]), 5745);
            // Actual 0.4.14 data include the northern 安卡 between 架 and 坡.
            // Require the same visible first four and IDs in both engines.
            ChineseInputOptions mixed = new ChineseInputOptions(true, true, 255, new int[0]);
            List<Candidate> ga = engine.typingMatches("ga", Mode.HAN, Orthography.YE, "", mixed);
            String[] forms = {"架", "安卡", "坡", "石"};
            String[] ids = {"w684", "stedt-rn-415461", "w1740", "w2059"};
            for (int i = 0; i < forms.length; i++) {
                check(ga.get(i).text.equals(forms[i]) && ga.get(i).lexemeIds.equals(ids[i]),
                        "First Han page lost " + forms[i] + " / " + ids[i]);
            }
            reviewedLoans(engine, dir.resolve("words.tsv"), mixed);
            String[][] loans = {
                    {"sanggo", "山歌", "xu213-2-1"}, {"xianzang", "乡长", "w2469"},
                    {"sixian", "实现", "w2130"}, {"dangsi", "当时", "w557"}, {"didian", "地点", "w585"},
                    {"mujian", "木匠", "w1579"}, {"sigai", "世界", "w2080"}, {"kucai", "苦菜", "w1170"},
                    {"bangzang", "班长", "w235"}, {"xiaoxiao", "学校", "w2483"}
            };
            for (String[] loan : loans) {
                Candidate first = engine.typingMatches(loan[0], Mode.HAN, marked, "", mixed).get(0);
                check(first.plainHanLoan && !first.chineseReverse && first.text.equals(loan[1])
                        && first.lexemeIds.equals(loan[2]) && first.consumed == loan[0].length(),
                        "Reviewed Han spelling displaced: " + loan[0] + " -> " + first.text);
            }
            for (String[] prefix : new String[][]{{"zhongguo", "中", "guo"}, {"guo", "国", ""}}) {
                check(engine.typingMatches(prefix[0], Mode.HAN, marked, "", mixed).stream().anyMatch(c ->
                        c.kind == CandidateEngine.Kind.CHINESE && c.text.equals(prefix[1])
                        && CandidateEngine.suffixAfterChoice(prefix[0], c.consumed).equals(prefix[2])),
                        "Missing Mandarin edit " + prefix[1] + " with remainder " + prefix[2]);
            }
            if (enabled) for (String key : new String[]{"qima", "chifan"}) {
                Candidate first = engine.typingMatches(key, Mode.HAN, marked, "", mixed).get(0);
                check(first.chineseReverse && first.session.rankReason.equals("ov"),
                        "Loan displaced the attested verb-object expression for " + key);
            }
            Candidate child = find(engine.handwritingSuggestions("波", Mode.HAN, Orthography.YE), "波俐", "w309");
            check(child.shortMeaning.equals("孩子") && child.meaning.contains("小孩"),
                    "Short gloss and expanded sense on handwriting continuation");
            Candidate append = engine.nextHandwrittenGlyphs("前波").get(0);
            check(append.text.equals("俐") && append.consumed == 0 && append.shortMeaning.equals(child.shortMeaning)
                    && append.meaning.equals(child.meaning), "Append the next glyph without replacing the existing stem");
            List<Candidate> handMatches = engine.handwrittenWordsAndExtensions("前树稀步李");
            Candidate chestnut = find(handMatches, "树希布里", "w2169");
            Candidate star = find(handMatches, "希布里", "w2432");
            check(chestnut.consumed == 4 && chestnut.shortMeaning.equals("板栗")
                    && star.consumed == 3 && star.shortMeaning.equals("星"),
                    "Handwriting must preserve both replacement lengths");
            // The legacy spelling card merges several senses of gaf, including
            // non-verbs. Its surface cannot be used to infer an arbitrary ID.
            Candidate eat = engine.typingMatches("gaf", Mode.PINYIN, Orthography.YE, "w309", null)
                    .stream().filter(c -> c.text.equals("gaf")).findFirst().get();
            check((eat.session != null) == enabled, "Legacy build must not invoke the session");
            Candidate extended = engine.handwrittenWordsAndExtensions("𠀀前波粒").stream()
                    .filter(c -> c.text.equals("波立垄")).findFirst().get();
            check(extended.consumed == 2 && extended.handPrefixLength == 2, "Handwriting edit boundary");
            check(engine.handwrittenWords("前˻阿", Mode.HAN, marked).isEmpty(), "Caret inside joined Han");
            List<Candidate> reverseOff = engine.typingMatches("chirou", Mode.PINYIN, marked, "", null);
            check(reverseOff.stream().noneMatch(c -> c.chineseReverse), "Reverse disabled");
            String sentence = "ngafyergaf。";
            Candidate partial = engine.typingMatches(sentence, Mode.PINYIN, Orthography.YE, "", null)
                    .stream().filter(c -> c.text.equals("ngaf") && c.consumed == 4).findFirst().get();
            check(CandidateEngine.suffixAfterChoice(sentence, partial.consumed).equals("yergaf。"),
                    "An alternate prefix remains editable after a complete sentence");
            check(engine.typingMatches("nihao", Mode.HAN, Orthography.YE, "", null).stream()
                    .anyMatch(c -> c.kind == CandidateEngine.Kind.CHINESE && c.text.equals("你好")),
                    "Chinese fallback remains selectable with reverse lookup off");
            if (enabled) {
                endingActions();
                int[] uses = {2, 1, 7, 2, Integer.MAX_VALUE, 0, 7};
                check(Arrays.equals(NativeCore.rankPersonal(uses), new int[]{4, 2, 6, 0, 3}),
                        "The personal threshold, descending counts and stable ties match the existing dictionary");
                check(NativeCore.rankPersonal(new int[0]).length == 0, "No private suggestions without counts");
                Candidate wo = engine.typingMatches("wo", Mode.PINYIN, marked, "", mandarin).get(0);
                check(wo.text.equals("wō") && wo.lexemeIds.equals("w2373")
                        && wo.session.source.equals("dictionary"), "Prefer a direct spelling in the mobile profile");
                Candidate hand = find(engine.handwritingSuggestions("玻", Mode.HAN, Orthography.YE), "波俐", "w309");
                check(hand.session != null && hand.consumed == 1, "Handwriting suggestions use Session");
                String chained = "chirouzzbozzla";
                Candidate suffix = engine.typingMatches(chained, Mode.PINYIN, marked, "w309", mandarin)
                        .stream().filter(c -> c.lexemeIds.equals("w2059 w684") && c.session.chain.equals("bo-la"))
                        .findFirst().orElseThrow(() -> new AssertionError("No mixed OV+suffix candidate"));
                check(suffix.session.composed && suffix.session.source.equals("suffix")
                        && suffix.session.start == 0 && suffix.session.end == chained.length()
                        && suffix.consumed == chained.length() && suffix.session.history.equals("w309")
                        && suffix.text.equals("sǐ gá-bola"), "Suffix range, surface, host and history");
                check(engine.typingMatches(chained, Mode.PINYIN, marked, "", null).stream()
                        .noneMatch(c -> c.chineseReverse || c.session.composed), "Disable reverse lookup on stems too");
                check(engine.typingMatches(chained, Mode.PINYIN, marked, "",
                        mandarin.withMandarin(false).withSouthwestern(true)).stream()
                        .noneMatch(c -> c.lexemeIds.equals("w2059 w684")), "Regional selection applies to suffix stems");
                check(engine.typingMatches("chihuan", Mode.PINYIN, marked, "",
                        mandarin.withFuzzyRule(1, true)).stream().anyMatch(c -> c.shortMeaning.equals("吃饭")),
                        "The mixed query honors f / hu");
                check(engine.typingMatches("chihuan", Mode.PINYIN, marked, "", mandarin).stream()
                        .noneMatch(c -> c.shortMeaning.equals("吃饭")), "Fuzzy pairs remain opt-in");
                check(eat.session.history.equals("w309"), "Spelling has the same history as reverse lookup");
                Candidate predicted = find(engine.nextWords("w2548", Mode.HAN, Orthography.YE), "架", "w684");
                check(predicted.session.history.equals("w2548") && predicted.session.start == 0
                        && predicted.session.end == 0, "Prediction context is not editable text");
                Candidate ov = find(engine.typingMatches("chirou", Mode.PINYIN, marked, "w309", mandarin),
                        "sǐ gá", "w2059 w684");
                check(ov.session.composed && ov.session.history.equals("w309") && ov.consumed == 6,
                        "Ordered OV source IDs and caller-supplied history");
                check(ov.session.pos.equals("vt.") && ov.session.dialect.equals("north")
                        && ov.session.fixedTone.equals("f"), "Preserve POS, dialect and final tone");
                check(!ov.session.source.isEmpty() && !ov.session.rankReason.isEmpty()
                        && !ov.meaning.contains("w2059"), "Source and rank stay separate from the gloss");
                check(extended.session.start == 3 && extended.session.end == 5
                        && extended.appendSuffix().session == extended.session, "Original UTF-16 range survives projection");
                check(engine.typingMatches("chirou", Mode.PINYIN, marked, "",
                        mandarin.withMandarin(false).withSouthwestern(true)).stream()
                        .noneMatch(c -> c.lexemeIds.equals("w2059 w684")), "Do not re-enable Mandarin via OV");
                Candidate alias = find(engine.typingMatches("chidongxi", Mode.PINYIN, marked, "", mandarin),
                        "yě gá", "han-tujia-85-f8914bb80cee28");
                check(!alias.session.composed && alias.session.history.isEmpty()
                        && alias.session.verbHost.equals("w684") && alias.session.nextEndings.length > 0,
                        "Alias retains one dictionary ID and no previous editor history");
                check(alias.endingHost(alias.lexemeIds).equals("w684") && alias.endingHost("").isEmpty(),
                        "Ambiguous merged cards must not inherit an arbitrary verb");
                check(ov.session.verbHost.equals("w684") && ov.session.nextEndings.length > 0,
                        "Verb host and available endings are determined by the final object-verb ID");
            }
        }
        System.out.println("Android JNI bridge passed (session=" + enabled + ")");
    }
}
