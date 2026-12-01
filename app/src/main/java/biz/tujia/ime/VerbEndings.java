package biz.tujia.ime;

import java.io.*;
import java.util.*;

final class VerbEndings {
    final Map<String, Boolean> byId = new HashMap<>();
    final Map<String, int[]> byForm = new HashMap<>();

    VerbEndings(InputStream data) throws IOException {
        try (BufferedReader reader = new BufferedReader(new InputStreamReader(data, "UTF-8"))) {
            for (String line; (line = reader.readLine()) != null;) {
                String[] row = line.split("\t", -1);
                boolean verb = row[3].equals("1");
                byId.put(row[0], verb);
                int weight = 1 + Integer.parseInt(row[4]);
                add(row[1], verb, weight);
                if (!row[2].equals(row[1])) add(row[2], verb, weight);
            }
        }
    }

    private void add(String form, boolean verb, int weight) {
        int[] counts = byForm.computeIfAbsent(form, k -> new int[2]);
        counts[verb ? 1 : 0] += weight;
    }

    double confidence(String form, String ids) {
        String head = ids.substring(ids.lastIndexOf(' ') + 1);
        if (!head.isEmpty()) return Boolean.TRUE.equals(byId.get(head)) ? 1 : 0;
        int[] counts = byForm.get(form);
        return counts == null ? 0 : (double) counts[1] / (counts[0] + counts[1]);
    }

    // base, everyday Chinese gloss, fixed Ye tone (empty for alternating tones), marked fixed form
    static final String[][] ROOT = {
        {"liao","过了","",""}, {"lie","了","",""}, {"la","正在","",""},
        {"bo","着","",""}, {"hu","快要","",""}, {"mo","着、同时","r","mǒ"},
        {"ji","完","",""}, {"duo","得、要","",""}, {"da","没","",""},
        {"xi","的、得","",""}, {"nie","的、还","",""}, {"niexi","的","",""},
        {"ci","……的东西","",""}, {"ma","……的人","",""}, {"zo","……的地方","",""},
        {"lu","去了","r","lǔ"}, {"ta","不想","x","tā"}
    };
    private static final Set<String> NOMINAL = new HashSet<>(Arrays.asList("xi","nie","niexi","ci","ma","zo"));

    static String[][] following(String chain) {
        if (chain.isEmpty()) return ROOT;
        String last = chain.substring(chain.lastIndexOf('-') + 1);
        if (NOMINAL.contains(last) || last.equals("mo")) return new String[0][];
        List<String[]> choices = new ArrayList<>();
        if (chain.equals("bo")) choices.add(new String[]{"la","过","",""});
        if (chain.equals("ji")) choices.add(new String[]{"liao","了","",""});
        for (String[] row : ROOT) {
            if (NOMINAL.contains(row[0])) choices.add(row);
        }
        return choices.toArray(new String[0][]);
    }

    static String convertedChain(String word) {
        int boundary = word.lastIndexOf('-');
        if (boundary < 0) return "";
        String suffix = word.substring(boundary + 1);
        if (suffix.equals("bola") || suffix.equals("boxlax") || suffix.equals("borlar")) return "bo-la";
        if (suffix.equals("bolu") || suffix.equals("boxlur") || suffix.equals("borlur")) return "bo-lu";
        for (String base : Arrays.asList("hu","la","lie","liao","bo"))
            if (suffix.equals(base) || suffix.equals(base+"x") || suffix.equals(base+"r")) return base;
        return "";
    }

    static String separator(String chain, String ending) {
        if (chain.equals("bo") && ending.equals("la")) return "";
        return ending.equals("mo") ? " " : "-";
    }

    // The modal combinations retain the tones of attested whole forms.
    static final String[][] MODALS = {
        {"duohu", "可以……了", "duoxhur", "duohu"},
        {"tihu", "该……了", "tixhur", "tihu"},
        {"tiehu", "该……了", "tierhux", "tiehu"}
    };

    static boolean matchesPrefix(String prefix, String[] option, String spelling, boolean modal) {
        return option[0].startsWith(prefix) || spelling.startsWith(prefix)
                || modal && ("do".startsWith(prefix) || "def".startsWith(prefix) && !option[0].equals("duohu"));
    }

    static String[] spellings(String[] ending, boolean ye) {
        if (!ending[2].isEmpty()) return new String[]{ye ? ending[0]+ending[2] : ending[3]};
        if (ye && ending[0].equals("niexi")) return new String[]{"niexxix", "nierxir"};
        return ye ? new String[]{ending[0]+"x", ending[0]+"r"} : new String[]{ending[0]};
    }
}
