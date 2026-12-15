"""Attribute bytes read and net C++ allocations at each mapped decode step."""
import argparse
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

HERE = Path(__file__).resolve().parent
SRC = HERE.parents[1] / "shared/src"


def instrument(out):
    # Only instrument a disposable copy. Reuse the single-threaded glibc
    # counter from the feature ablation, without changing the runtime.
    for path in SRC.iterdir():
        if path.is_file():
            shutil.copyfile(path, out / path.name)
    hand = out / "handwords.hpp"
    hand.write_text(hand.read_text().replace("private:", "public:"))
    file = out / "lexicon_packed.inc"
    head, sep, tail = file.read_text().partition("Lexicon::Impl::Impl(Image source)")
    assert sep
    def replace(a, b):
        nonlocal tail
        assert tail.count(a) == 1, a
        tail = tail.replace(a, b)

    replace("    header.finish();", r'''    header.finish();
    size_t left = r.data.size(), previous = current();
    std::printf("frame\t%zu\t0\nstrings\t%zu\t0\n", image.size - left - pool.size(), pool.size());
    auto mark = [&](const char* name) {
        std::printf("%s\t%zu\t%zu\n", name, left - r.data.size(), current() - previous);
        left = r.data.size();
        previous = current();
    };''')
    for start, names, call in [
        ("for (auto map : {&spellings", "spellings markedWords shortKeys hanWords aliases syllables markedSyllables handExtensions",
         "map->load(r, entries.size());"),
        ("for (auto index : {&nasalWords", "nasalWords markedNasalWords yeTones nasalShortKeys nasalSyllables markedNasalSyllables",
         "loadVariants(r, *index, entries.size());"),
    ]:
        code = tail[tail.index(start):tail.index(call) + len(call)]
        replacement = []
        for name in names.split():
            stmt = call.replace("map->", name + ".").replace("*index", name)
            replacement.append(f'{stmt} mark("{name}");')
        replace(code, "\n    ".join(replacement))
    for before, label in [
        ("chineseWords.load", "entries"), ("spellings.load", "chineseWords"),
        ("spellingPrefixes.load", "chineseKeys"), ("markedPrefixes.load", "spellingPrefixes"),
        ("loadVariants(r, nasalWords", "markedPrefixes"), ("loadInitials(r, variant", "nasalChinese"),
        ("PackedHand::load", "variantInitials"), ("chineseWritten.rows", "handwriting"),
        ("glossPrefixes.rows", "chineseWritten"), ("lexicalIds.load", "glossPrefixes"),
        ("for (auto map : {&partsOfSpeech", "ids_standardHan"),
        ("for (auto n = r.count(); n; --n) verbIds", "pos_accents_context"), ("glossEntries.load", "verbs"),
        ("PackedChinese::load", "glossKeys"), ("rankedPredictions =", "pronunciations"),
        ("r.finish();", "predictions"),
    ]:
        replace("    " + before, f'    mark("{label}");\n    ' + before)
    # Force every lazy row exactly once and report its heap separately.
    replace("    r.finish();", r'''    r.finish();
    auto warm = [](const auto& rows, const char* label) {
        size_t base = current();
        for (size_t i = 0; i < rows.size(); ++i) (void)rows[i];
        std::fprintf(stderr, "%s: %zu rows, +%zu bytes\n", label, rows.size(), current() - base);
        std::printf("%s\t0\t%zu\n", label, current() - base);
    };
    warm(chineseWords, "allChinese");
    warm(handwriting.words, "allHand");''')
    # A nested part of "pronunciations", not an additional top-level
    # section. The remaining reading/gloss IDs are shared with exact search.
    for start, code in (
        ("c.starts_.load(r, 0);", """const size_t begin = r.data.size(), heap = current();
        size_t regional = 0, fuzzy = 0;
        c.starts_.load(r, 0);"""),
        ("auto text = r.text();", "const size_t left = r.data.size(); auto text = r.text();"),
        ("options.push_back({std::move(text), packed::narrow(r.bounded(UINT32_MAX))});",
         """options.push_back({std::move(text), packed::narrow(r.bounded(UINT32_MAX))});
                if (options.back().rules == ChineseSouthwestern) regional += left - r.data.size();
                else if (options.back().rules) fuzzy += left - r.data.size();"""),
        ("auto count = r.count();\n        c.readings.reserve(count);", r"""
        std::fprintf(stderr, "pronunciations subset (starts and syllables): %zu bytes, +%zu heap, "
                     "including %zu fuzzy and %zu regional bytes\n",
                     begin - r.data.size(), current() - heap, fuzzy, regional);
        auto count = r.count();
        c.readings.reserve(count);""")
    ):
        assert head.count(start) == 1, start
        head = head.replace(start, code)
    file.write_text(head + sep + tail)
    shutil.copyfile(HERE / "features/allocations.hpp", out / "allocations.hpp")
    counter = '#include "allocations.hpp"\n#include <cstdio>\n'
    (out / "probe.cpp").write_text(counter + (out / "lexicon.cpp").read_text() + r'''
#include "mapped_index.hpp"
int main(int argc, char** argv) {
    if (argc != 2) return 1;
    auto source = tujia::mapIndex(argv[1]);
    size_t start = current();
    tujia::Lexicon dict(std::move(source));
    std::printf("total\t0\t%zu\n", current() - start);
}
''')


def main(path, rounds):
    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp)
        instrument(work)
        subprocess.run([os.getenv("CXX", "g++"), "-std=c++17", "-O2", "-DBIZIC_EXPERIMENT=1",
                        "-DBIZIC_PACKED=1", "probe.cpp", "-o", "sections"], cwd=work, check=True)
        rows = subprocess.check_output([work / "sections", path], text=True).splitlines()
        for _ in range(1, rounds):
            if subprocess.check_output([work / "sections", path], text=True).splitlines() != rows:
                raise RuntimeError("section measurements differ across starts")
        parsed = [line.split("\t") for line in rows]
        assert sum(int(r[1]) for r in parsed) == path.stat().st_size
        other = int(parsed[-1][2]) - sum(int(r[2]) for r in parsed[:-1])
        assert other >= 0
        print("section\tmapped_bytes\tconstructor_heap_bytes\toptional_cache_bytes")
        for label, file, heap in parsed[:-1]:
            lazy = label.startswith("all")
            print(label, file, 0 if lazy else heap, heap if lazy else 0, sep="\t")
        print("other", 0, other, 0, sep="\t")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("index", type=Path)
    parser.add_argument("--rounds", type=int, default=1)
    args = parser.parse_args()
    if args.rounds < 1:
        parser.error("rounds must be positive")
    main(args.index, args.rounds)
