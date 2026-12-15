#ifdef NDEBUG
#undef NDEBUG
#endif
#include "index_writer.hpp"
#include <chrono>
#include "packed_index.hpp"
#include <cassert>
#include <fstream>
#include <thread>

using namespace tujia;
#include "portable/replay_driver.hpp"

static void expectFailure(Lexicon::Image bytes) {
    try {
        Lexicon bad(std::move(bytes));
        assert(false);
    } catch (const std::invalid_argument&) {}
}

// Captured from 5169502 using Lexicon(tsv).pack() for the one-row
// legacy TSV "w1\tmif\tmi\t米\t米\t\t米". Keep this independent of Writer.
static void compatibilityAndUpdate() {
    static constexpr unsigned char fixture[] = {
        66, 73, 90, 73, 67, 73, 68, 88, 1, 12, 2, 119, 49, 3, 109, 105, 102, 3, 231, 177, 179, 0, 251, 2,
        3, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 20, 0, 0, 0, 0, 0, 3, 7, 7, 7, 3, 11, 0,
        1, 0, 0, 0, 1, 1, 243, 248, 1, 1, 7, 0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 0, 6, 0,
        0, 0, 3, 109, 105, 102, 0, 0, 2, 1, 0, 0, 0, 0, 6, 0, 0, 0, 3, 109, 105, 102, 0, 0,
        2, 1, 0, 0, 0, 0, 5, 0, 0, 0, 2, 109, 105, 0, 0, 2, 1, 0, 0, 0, 0, 6, 0, 0,
        0, 3, 231, 177, 179, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0,
        0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 4, 0, 0, 0, 9,
        0, 0, 0, 1, 109, 0, 0, 2, 109, 105, 0, 0, 2, 2, 0, 0, 0, 0, 4, 0, 0, 0, 9, 0,
        0, 0, 1, 109, 0, 0, 2, 109, 105, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0,
        0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0,
        0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 1, 243, 248, 1, 1, 0, 1, 0, 1, 243, 248, 1, 1, 0,
        1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0,
        0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 3, 0, 0, 0, 7, 1, 0,
        2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 60, 129, 187, 97,
    };
    const std::string first(reinterpret_cast<const char*>(fixture), sizeof fixture);
    const auto second = Lexicon("id\tword\tkey\tmeaning\trecommended\taliases\tvariants\n"
                                "w2\tmif\tmi\t饭\t饭\t\t饭\n").pack();
    assert(std::string_view(second).substr(0, packed::magic.size()) == packed::magic);
    assert(second.substr(packed::magic.size(), 4) == "\x04\x03\x02\x01");
    namespace fs = std::filesystem;
    const auto dir = fs::temp_directory_path() /
        ("bizic-" + std::to_string(std::chrono::steady_clock::now().time_since_epoch().count()));
    if (!fs::create_directory(dir)) throw std::runtime_error("test directory exists");
    auto file = dir / fs::u8path("词库.idx");
    auto read = [&] {
        auto image = mapIndex(file.u8string().c_str());
        return std::string(image.data.get(), image.size);
    };
    auto rejected = [&](const std::string& bytes) {
        try {
            packed::replaceIndex(file, bytes);
            assert(false);
        } catch (const std::invalid_argument&) {}
        assert(read() == first);
    };
    packed::replaceIndex(file, first);
    rejected(second.substr(0, second.size() - 1));
    for (auto i : {packed::magic.size() - 1, packed::magic.size()}) {
        // Defeat the CRC guard to exercise version and byte-order handling.
        packed::Writer altered{second.substr(0, second.size() - 4)};
        altered.data[i] ^= 8;
        altered.fixed(packed::checksum(altered.data));
        rejected(altered.data);
    }
    bool retry = false;
    {
        const Lexicon active(mapIndex(file.c_str()));
#ifdef _WIN32
        try {
            packed::replaceIndex(file, second);
        } catch (const std::system_error&) {
            // Some filesystems refuse to replace names with active views.
            // The caller must be able to retry after the last view closes.
            assert(read() == first);
            retry = true;
        }
#else
        packed::replaceIndex(file, second);
#endif
        const auto hits = active.lookup("mif", Mode::Han);
        assert(!hits.empty() && hits.front().text == "米");
    }
    if (retry) packed::replaceIndex(file, second);
    assert(read() == second);
    const auto updated = Lexicon(mapIndex(file.c_str())).lookup("mif", Mode::Han);
    assert(!updated.empty() && updated.front().text == "饭");
    fs::remove(file);
    std::ofstream(file, std::ios::binary).close();
    try { mapIndex(file.c_str()); assert(false); } catch (const std::runtime_error&) {}
    fs::remove(file);
    assert(fs::is_empty(dir));
    fs::remove(dir);
}

static void rowWidths() {
    for (unsigned i = 0; i < 4; ++i) {
        const auto length = size_t{1} << (8 * i);
        packed::Writer w;
        w.rows(std::vector<size_t>{length}, [](auto& row, auto n) { row.data.assign(n, 'a'); });
        assert(w.data[1] == i + 1);
        packed::Rows rows;
        packed::Reader reader{w.data};
        rows.read(reader);
        reader.finish();
        assert(rows.size() == 1 && rows.row(0).data.size() == length);
    }
    // Illegal width, truncated table, nonmonotonic offsets, and out-of-bounds sentinel.
    for (auto encoded : {std::string("\1\0", 2), std::string("\1\5", 2),
                         std::string("\1\4\0", 3), std::string("\2\1\0\2\1ab", 7),
                         std::string("\1\1\0\3ab", 6)}) {
        try {
            packed::Reader reader{encoded};
            packed::Rows{}.read(reader);
            assert(false);
        } catch (const std::invalid_argument&) {}
    }
}

int main(int argc, char** argv) {
    compatibilityAndUpdate();
    rowWidths();
    assert(argc == 2);
    auto image = mapIndex((std::string(argv[1]) + "/bizic.idx").c_str());
    for (size_t n : {size_t(0), size_t(1), image.size / 2, image.size - 1})
        expectFailure({image.data, n});
    std::string bytes(image.data.get(), image.size);
    auto changed = [&](size_t pos) {
        bytes[pos] ^= 1;
        expectFailure({std::shared_ptr<const char>(image.data, bytes.data()), bytes.size()});
        bytes[pos] ^= 1;
    };
    changed(packed::magic.size() - 1);
    changed(image.size / 2);
    changed(image.size - 1);
    // Malformed offsets and overflowing varints must fail even outside the
    // outer checksum guard. Exercise 32-bit postings above the 16-bit limit.
    packed::Index original, index;
    original["test"] = {0, 65535, 65536};
    packed::Writer payload;
    original.save(payload);
    packed::Reader r{payload.data};
    index.load(r, 65537);
    assert(index.width == 4 && index.lookup("test") == original.at("test"));
    r.finish();
    for (auto input : {std::string(10, char(255)), std::string(1, char(128)), std::string("\x80\0", 2)}) {
        try { packed::Reader{input}.number(); assert(false); } catch (const std::invalid_argument&) {}
    }
    auto offsets = payload.data;
    offsets.at(4) = char(255); // one-byte sentinel after width, count, offset width, zero
    try {
        packed::Reader bad{offsets};
        index.load(bad, 65537);
        assert(false);
    } catch (const std::invalid_argument&) {}
    const Lexicon dict(std::move(image));
    auto query = [&] {
        for (int i = 0; i < 12; ++i) {
            assert(!dict.handwrittenWords("波立", Mode::Han, Orthography::Ye, true).empty());
            assert(!dict.lookup("lingchen", Mode::Han).empty());
            assert(!dict.reverseChinese("chi", Mode::Pinyin, Orthography::Ye, "", false).empty());
        }
    };
    std::vector<std::thread> tasks;
    for (int i = 0; i < 6; ++i) tasks.emplace_back(query);
    for (auto& worker : tasks) worker.join();
    return replayMain(argc, argv);
}
