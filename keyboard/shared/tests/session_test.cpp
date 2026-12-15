// Independent examples pinned to the checked-in dictionary, not derived
// from the OV frame generator, learning counts or candidate display text.
#include "session.hpp"
#include "fixture.hpp"
#include <algorithm>
#include <cassert>
#include <fstream>
#include <iostream>
#include <iterator>

using namespace tujia;
namespace {
std::string read(const std::string& file) {
    std::ifstream stream(file);
    assert(stream.good());
    return {std::istreambuf_iterator<char>(stream), {}};
}

Choice find(const std::vector<Choice>& menu, const std::string& text, const std::string& ids) {
    for (auto& c : menu) if (c.text == text && c.lexemeIds == ids) return c;
    std::cerr << "Missing " << text << " [" << ids << "]\n";
    std::abort();
}

Choice first(Session& session, const std::string& input, Output out = Output::Marked) {
    auto hits = session.query({input, Mode::Pinyin, out});
    if (hits.empty()) {
        std::cerr << "No result for " << input << '\n';
        std::abort();
    }
    return hits.front();
}

// Use one-based ranks for comparisons with the six visible candidate slots.
// An exact source ID can be much further down the menu than its homograph.
int rankOf(const std::vector<Choice>& menu, const std::string& text, const std::string& id = {}) {
    for (const auto& c : menu)
        if (c.text == text && (id.empty() || c.lexemeIds == id)) return c.rank + 1;
    return 0;
}

void plainRanking(Session& s) {
    std::ifstream rows("shared/tests/plain-ranking.tsv");
    std::string key, text, id, winner;
    std::getline(rows, winner); // header
    int old, before, mixed, direct, count = 0;
    while (rows >> key >> text >> id >> old >> before >> mixed >> direct) {
        std::getline(rows >> std::ws, winner);
        assert(before > old && direct <= old);
        Request r{key};
        for (bool spelling : {false, true}) {
            r.preferSpelling = spelling;
            const auto menu = s.query(r);
            const int expected = spelling ? direct : mixed;
            if (rankOf(menu, text) != expected || !rankOf(menu, winner)) {
                std::cerr << "Ranking changed: " << key << " " << id << " spelling=" << spelling << '\n';
                std::abort();
            }
            auto exact = find(menu, text, id);
            assert(exact.start == 0 && exact.end == int(key.size()) && !exact.chineseReverse);
        }
        ++count;
    }
    assert(count == 32);
    // Outside the sample. The r in -er can be part of an untoned word,
    // while an explicitly typed tone on both syllables disambiguates it.
    assert(first(s, "kongqier").lexemeIds == "yubao-60756-v-1581");
    assert(first(s, "kongxqier").lexemeIds == "yubao-60757-v-0448");
    assert(first(s, "kongfqierx").lexemeIds == "yubao-60756-v-1581");
    Request r{"wo"};
    assert(s.query(r).front().lexemeIds == "w1585");
    r.preferSpelling = true;
    assert(s.query(r).front().lexemeIds == "w2373");
    r.input = "qima";
    assert(rankOf(s.query(r), "qímā", "w1795") == 2);
    assert(first(s, "qima").phraseGloss == "骑马");
    r.input = "ga-hu";
    assert(s.query(r).front().chain == "hu"); // explicit boundaries still win
    r.allowReverse = false;
    for (const auto& input : {"wo", "chirou", "chirou-lie", "chiroulie"}) {
        r.input = input;
        for (const auto& c : s.query(r)) assert(!c.chineseReverse && !c.composed);
    }
}

// Optional exhaustive check. The caller groups the rows by key to query
// each menu only once, even when several hundred senses share an input.
void auditPlain(Session& s) {
    std::string key, previous, text, id;
    std::vector<Choice> mixed, direct;
    while (std::cin >> key >> text >> id) {
        if (key != previous) {
            Request r{key};
            mixed = s.query(r);
            r.preferSpelling = true;
            direct = s.query(r);
            previous = key;
        }
        std::cout << id << '\t' << rankOf(mixed, text) << '\t' << rankOf(mixed, text, id)
                  << '\t' << rankOf(direct, text) << '\t' << rankOf(direct, text, id) << '\n';
    }
}

void morphology(Session& s) {
    auto eat = first(s, "gaf");
    assert(eat.lexemeIds == "w684" && eat.verbHost == "w684" && eat.pos == "vt.");
    assert(eat.lastSyllable == "gaf" && eat.fixedTone == "f" && !eat.nextEndings.empty());
    auto nominal = first(s, "gaf-bo-la-ma");
    assert(nominal.text == "gá-bola-ma" && nominal.chain == "bo-la-ma");
    assert(nominal.nextEndings.empty() && nominal.verbHost == "w684");
    assert(nominal.lexemeIds == "w684" && nominal.allowedTones == "xr" && nominal.fixedTone.empty());
    assert(first(s, "gafzzmo").text == "gá mǒ" && first(s, "gaf-lu").fixedTone == "r");
    assert(first(s, "gaf-ta", Output::Ye).text == "gaf-tax");
    assert(first(s, "gaf-duohu", Output::Ye).text == "gaf-duoxhur");
    assert(first(s, "gaf-da").text == "gá-da");
    assert(first(s, "gaf-ji-liao").shortMeaning == "了");
    assert(s.query({"ngaf-"}).empty() && s.query({"gaf-mo-ma"}).empty());
    assert(first(s, "gaf-niexi", Output::Ye).lastSyllable == "xix");
    assert(first(s, "chi-zo").verbHost == "w684");
    // A property verb is eligible independently of its translated gloss.
    assert(first(s, "gar-hu").text == "gǎ-hu");
}

void identity(Session& s) {
    const auto all = s.query({"gaf"});
    auto angry = find(all, "gá", "w685");
    auto eat = find(all, "gá", "w684");
    assert(angry.meaning != eat.meaning && angry.rank != eat.rank);
    assert(find(s.query({"mav"}), "mà", "w1459").loan);
    assert(first(s, "gongxrenr", Output::Ye).lexemeIds == "w772");
    assert(first(s, "seliao").text == "séliào");
    assert(first(s, "se-liao").text == "sē-liao");
    assert(first(s, "gahu").text == "gá-hu");
    auto alias = first(s, "chidongxi");
    assert(alias.source == "alias" && alias.lexemeIds == "han-tujia-85-f8914bb80cee28");
    assert(alias.shortMeaning == "吃东西" && alias.meaning.find("吃食") != std::string::npos);
    auto meal = first(s, "chifan-lie");
    assert(meal.lexemeIds == "han-tujia-84-9e0b8943972713" && meal.verbHost == "w684");
    assert(meal.phraseGloss == "吃饭" && meal.shortMeaning == "了" && !meal.composed);
    auto fish = s.query({"maiyu-lie"});
    assert(fish.front().lexemeIds == "baojing-shilu-1783" && fish.front().verbHost == "w1411");
    assert(find(fish, "sóng pū-lie", "w2139 w1754").phraseGloss == "买鱼");
    assert(find(s.query({"mairoulie"}), "sǐ lǔ-lie", "w2059 w1411").composed);
    assert(first(s, "chitang").shortMeaning == "池塘");
    const auto reverse = s.query({"chitang", Mode::Pinyin, Output::Marked, Intent::Reverse});
    assert(reverse.front().shortMeaning == "池塘" && reverse.back().composed);
    auto choices = s.query({"mairou"});
    auto buy = find(choices, "sǐ pū", "w2059 w1754");
    auto sell = find(choices, "sǐ lǔ", "w2059 w1411");
    assert(buy.rank < sell.rank && sell.composed && sell.verbHost == "w1411");
    s.commit(sell, true);
    Request r{"mairou"};
    r.learn = true;
    auto learned = s.query(r).front();
    assert(learned.lexemeIds == sell.lexemeIds && learned.rankReason == "learned");
    assert(learned.history == sell.lexemeIds && first(s, "mairou").lexemeIds == buy.lexemeIds);
    s.commit(angry);
    assert(s.history() == "w2059 w1411 w685");
    assert(s.addPhrase("XXQa", "原样🌲") && !s.addPhrase("", "empty"));
    auto custom = first(s, "xxqa");
    assert(custom.text == "原样🌲" && custom.lexemeIds.empty());
    s.commit(custom);
    assert(s.history().empty());
    assert(first(s, "ngafyergaf").lexemeIds == "w1585 w2548 w684");
    auto han = first(s, "chirou", Output::Ipa);
    assert(han.text == "sɿ²¹ ka³⁵" && han.lexemeIds == "w2059 w684");
    assert(first(s, "bav", Output::Ipa).text == "pa⁵³");
    assert(first(s, "bav-lie", Output::Ipa).text == "pa⁵³liɛ⁵⁵");
    assert(first(s, "gaf-mo", Output::Ipa).text == "ka³⁵ mɔ²¹");
    r = {"chirou", Mode::Han, Output::Marked, Intent::Reverse};
    find(s.query(r), "石架", "w2059 w684");
    r.chineseInput = ChineseNoMandarin | ChineseSouthwestern;
    for (const auto& c : s.query(r)) assert(!c.composed);
}

void edits(Session& s) {
    Request r{"𠀀前吃肉后", Mode::Pinyin, Output::Marked, Intent::Reverse};
    r.caret = 5;
    r.handwritten = true;
    auto c = find(s.query(r), "sǐ gá", "w2059 w684");
    assert(c.start == 3 && c.end == 5 && c.consumed == 2);
    r = {"ga\u0301xx"};
    r.caret = 3;
    assert(find(s.query(r), "gá", "w684").consumed == 3);
    r.caret = 2;
    assert(s.query(r).empty());
    r.input = "𠀀后";
    r.caret = 1;
    assert(s.query(r).empty());
    r.caret = 4;
    assert(s.query(r).empty());
    assert(s.query({"\xc0\xaf"}).empty() && s.query({"\xed\xa0\x80"}).empty());
    assert(s.query({std::string("a\0g", 3)}).empty() && s.query({std::string(600, 'a')}).empty());
    assert(first(s, "kha~35", Output::DirectIpa).text == "kʰã³⁵");
    s.setIpa(read("app/src/main/assets/ipa-completions.tsv"));
    r = {"a²¹dʑe⁵⁵", Mode::Pinyin, Output::Ipa, Intent::IpaPrefix};
    r.dialects = 2;
    auto south = s.query(r);
    assert(!south.empty() && south.front().dialect == "south" && south.front().shortMeaning == "手");
    r.dialects = 1;
    for (const auto& v : s.query(r)) assert(v.dialect != "south");
    r.input = "ma²";
    assert(find(s.query(r), "mã²¹", "").rankReason == "optional-nasal");
}
} // namespace

int main(int argc, char** argv) {
    assert(argc == 2 || (argc == 3 && std::string(argv[2]) == "--audit-plain"));
    const std::string dir = "shared/bundle/Assets/";
    auto words = read(dir + "words.tsv");
    const TestLexicon lexicon(words + read(dir + "northern-words.tsv"), read(dir + "ngrams.tsv"),
                          read(dir + "syllable_bigrams.tsv"), read(dir + "syllable_senses.tsv"),
                          read(dir + "handwriting-readings.tsv"), read(argv[1]));
    Session s(lexicon), another(lexicon);
    if (argc == 3) {
        auditPlain(s);
        return 0;
    }
    plainRanking(s);
    morphology(s);
    identity(s);
    edits(s);
    assert(another.history().empty());
    for (auto& c : another.query({"xxqa"})) assert(c.source != "personal");
    // An installed subset may omit either member. A generated rule alone
    // must never serve the word missing from the active data.
    const TestLexicon subset(words.substr(0, words.find('\n', words.find('\n') + 1)));
    Session narrow(subset);
    assert(narrow.query({"chirou", Mode::Pinyin, Output::Marked, Intent::Reverse}).empty());
    std::cout << "Session identity, morphology, learning, dialect and edit checks passed\n";
}
