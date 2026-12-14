// Measure a complete Session, never a build with language features removed.
#include "allocations.hpp"
#include "mapped_index.hpp"
#include "session.hpp"
#include "session_index.hpp"
#include "language_rules_data.hpp"
#include "strokes.hpp"
#include <algorithm>
#include <array>
#include <chrono>
#include <cstddef>
#include <cstdio>
#include <fstream>
#include <iterator>
#include <stdexcept>

namespace {
using namespace tujia;

std::string read(const char* path) {
    std::ifstream file(path);
    if (!file) throw std::runtime_error(path);
    return {std::istreambuf_iterator<char>(file), {}};
}

// Warm the necessary lazy lookups once, then measure complete result vectors.
// peak includes short-lived intermediates, held is the live menu only.
template<class F>
void measure(const char* name, F query) {
    using Clock = std::chrono::steady_clock;
    const auto before = current();
    const auto count = query().size();
    if (!count) throw std::runtime_error(name);
    const auto base = current();
    peak = base;
    size_t held = 0;
    std::array<double, 100> times;
    for (auto& us : times) {
        auto start = Clock::now();
        auto menu = query();
        us = std::chrono::duration<double, std::micro>(Clock::now() - start).count();
        if (menu.size() != count) throw std::runtime_error(name);
        held = current() - base;
    }
    if (current() != base) throw std::runtime_error("heap did not stabilize");
    std::sort(times.begin(), times.end());
    std::printf("query\t%s\t%zu\t%td\t%zu\t%zu\t%.3f\t%.3f\t%.3f\n", name, count,
                static_cast<std::ptrdiff_t>(base) - static_cast<std::ptrdiff_t>(before),
                held, peak - base, times[49], times[94], times[98]);
}

void queries(Session& s) {
    auto test = [&](const char* name, const Request& request) {
        measure(name, [&] { return s.query(request); });
    };
    test("prefix", {"banri", Mode::Han, Output::Ye, Intent::Completion});
    test("tone", {"bifzika"});
    test("reverse", {"chi", Mode::Pinyin, Output::Marked, Intent::Reverse});
    test("fuzzy", {"cihuan", Mode::Pinyin, Output::Marked, Intent::Reverse, ChineseFHu | ChineseChC});
    test("southwestern", {"qihuan", Mode::Pinyin, Output::Marked, Intent::Reverse,
                          ChineseSouthwestern | ChineseNoMandarin});
    test("suffix", {"gaf-bo-la"});
    test("ov", {"chirou"});
    test("ov_suffix", {"chirou-lie"});
    test("direct_ipa", {"nga24", Mode::Pinyin, Output::DirectIpa});
    test("dictionary_ipa", {"gaf", Mode::Pinyin, Output::Ipa});
    test("handwriting", {"波立", Mode::Han, Output::Ye, Intent::Handwritten});
    s.reset("w1585 w2548");
    test("prediction", {"", Mode::Han, Output::Ye, Intent::Next});
    test("syllable", {"kar", Mode::Han, Output::Ye, Intent::Syllable});
    s.reset();
    auto before = current();
    s.setIpa(read("app/src/main/assets/ipa-completions.tsv"));
    std::printf("heap\tipa_completions\t%zu\n", current() - before);
    test("ipa_prefix", {"ma²", Mode::Pinyin, Output::Ipa, Intent::IpaPrefix});
}
} // namespace

int main(int argc, char** argv) {
    if (argc != 2) return 1;
    using namespace tujia;
    auto start = current();
    Lexicon dict(mapIndex(argv[1]));
    std::printf("heap\tlexicon\t%zu\n", current() - start);
    Session session(dict);
    queries(session);
    auto before = current();
    Strokes strokes(read("shared/bundle/Assets/handwriting/medians.tsv"));
    if (strokes.size() != 3565) throw std::runtime_error("stroke model");
    std::printf("heap\tstrokes\t%zu\n", current() - before);
    const std::vector<std::vector<float>> ten{{15,40,45,39,85,39}, {48,8,46,90}};
    measure("strokes", [&] {
        auto result = strokes.recognize(ten, 12);
        if (result.size() != 12 || result.front() != "十") throw std::runtime_error("十");
        return result;
    });
    // Array storage only. string_view targets may be pooled with other features.
    std::printf("array\tov\t%zu\n", sizeof(index::phrases));
    std::printf("array\tendings\t%zu\n", sizeof(rules::endings) + sizeof(rules::detail::special)
                + sizeof(rules::detail::terminal) + sizeof(rules::detail::separators)
                + sizeof(rules::detail::converted) + sizeof(rules::detail::prefixes));
    std::printf("array\tshortcuts\t%zu\n", sizeof(rules::detail::codes) + sizeof(rules::detail::hints));
    std::printf("array\tsyllables\t%zu\n", sizeof(rules::detail::syllables));
}
