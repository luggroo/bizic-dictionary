#pragma once

// Private wire format used by the optional index compiler and reader.
// Little endian integers, length-delimited blocks, no pointers or STL object
// representations on disk. The reader borrows bytes from the Lexicon owner.
#include <algorithm>
#include <array>
#include <atomic>
#include <climits>
#include <cstdint>
#include <functional>
#include <limits>
#include <memory>
#include <optional>
#include <type_traits>
#include <stdexcept>
#include <string>
#include <string_view>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>

namespace tujia::packed {
using Ids = std::vector<size_t>;
using Map = std::unordered_map<std::string, Ids>;
// Offsets are byte counts in one table, never native addresses.
// Both versions work on 32- and 64-bit readers without unaligned loads.
static_assert(CHAR_BIT == 8 && sizeof(size_t) >= 4);
constexpr std::string_view legacyMagic = "BIZICIDX\x01";
constexpr std::string_view magic = "BIZICIDX\x02";
constexpr uint32_t byteOrder = 0x01020304;
[[noreturn]] inline void invalid() { throw std::invalid_argument("invalid Bizic index"); }

inline uint32_t narrow(size_t n) {
    if (n > UINT32_MAX) invalid();
    return static_cast<uint32_t>(n);
}

// CRC detects truncated or accidentally replaced offline files. This does
// not supersede signature verification by a distributor.
inline uint32_t checksum(std::string_view bytes) {
    static const auto table = [] {
        std::array<uint32_t, 256> t{};
        for (uint32_t i = 0; i < t.size(); ++i) {
            uint32_t x = i;
            for (int j = 0; j < 8; ++j) x = (x >> 1) ^ (x & 1 ? 0xedb88320u : 0u);
            t[i] = x;
        }
        return t;
    }();
    uint32_t value = ~0u;
    for (unsigned char c : bytes) value = table[(value ^ c) & 255] ^ (value >> 8);
    return ~value;
}

struct Writer {
    std::string data;
    void byte(uint8_t v) { data.push_back(static_cast<char>(v)); }
    void fixed(uint32_t v, unsigned width = 4) {
        for (unsigned i = 0; i < width; ++i) { byte(v & 255); v >>= 8; }
    }
    void number(uint64_t v) {
        while (v >= 128) { byte((v & 127) | 128); v >>= 7; }
        byte(v);
    }
    void block(std::string_view s) {
        number(narrow(s.size()));
        data.append(s);
    }
    void symbols(std::u32string_view s) {
        number(s.size());
        for (auto cp : s) number(cp);
    }
    template<class Records, class Encode>
    void rows(const Records& records, Encode encode) {
        Writer payload;
        std::vector<uint32_t> offsets;
        number(narrow(records.size()));
        offsets.reserve(records.size());
        for (const auto& value : records) {
            offsets.push_back(narrow(payload.data.size()));
            encode(payload, value);
        }
        const auto end = narrow(payload.data.size());
        const unsigned width = end <= UINT8_MAX ? 1 : end <= UINT16_MAX ? 2 : end <= 0xffffff ? 3 : 4;
        byte(width);
        for (auto offset : offsets) fixed(offset, width);
        fixed(end, width);
        data += payload.data;
    }
};

struct Reader {
    std::string_view data;
    bool legacy = false;
    std::string_view take(size_t n) {
        if (n > data.size()) invalid();
        auto result = data.substr(0, n);
        data.remove_prefix(n);
        return result;
    }
    uint8_t byte() { return static_cast<unsigned char>(take(1).front()); }
    uint32_t fixed() {
        auto s = take(4);
        uint32_t v = 0;
        for (int i = 3; i >= 0; --i) v = (v << 8) | static_cast<uint8_t>(s[i]);
        return v;
    }
    uint64_t number() {
        uint64_t result = 0;
        for (int shift = 0; shift <= 63; shift += 7) {
            uint8_t c = byte();
            if (shift == 63 && c > 1) invalid();
            result |= uint64_t(c & 127) << shift;
            if (c < 128) {
                if (shift && !c) invalid(); // redundant terminating byte
                return result;
            }
        }
        invalid();
    }
    size_t bounded(size_t maximum) {
        auto n = number();
        if (n > maximum) invalid();
        return static_cast<size_t>(n);
    }
    size_t count() { return bounded(data.size()); }
    size_t id(size_t limit) { if (!limit) invalid(); return bounded(limit - 1); }
    std::string_view block() { return take(count()); }
    std::string text() { return std::string(block()); }
    std::u32string symbols() {
        std::u32string s;
        for (auto n = count(); n; --n) s.push_back(bounded(UINT32_MAX));
        return s;
    }
    void finish() const { if (!data.empty()) invalid(); }
};

// One offset per row, plus a sentinel. Adjacent offsets also give the
// payload length. Decode only the bucket or record requested by the editor.
class Rows {
    std::string_view offsets_, data_;
    size_t count_ = 0;
    unsigned width_ = 0;
    uint32_t offset(size_t i) const {
        const auto* p = reinterpret_cast<const unsigned char*>(offsets_.data() + i * width_);
        uint32_t v = p[0];
        if (width_ >= 2) v |= uint32_t(p[1]) << 8;
        if (width_ >= 3) v |= uint32_t(p[2]) << 16;
        if (width_ == 4) v |= uint32_t(p[3]) << 24;
        return v;
    }
public:
    size_t size() const { return count_; }
    void read(Reader& r) {
        count_ = r.count();
        width_ = r.legacy ? 4 : r.byte();
        // Check before multiplying, including the extra sentinel on 32-bit.
        if (width_ < 1 || width_ > 4 || count_ >= r.data.size() / width_) invalid();
        offsets_ = r.take((count_ + 1) * width_);
        data_ = r.take(offset(count_));
        if (offset(0)) invalid();
        uint32_t previous = 0;
        for (size_t i = 1; i <= count_; ++i) {
            auto next = offset(i);
            if (next < previous) invalid();
            previous = next;
        }
    }
    Reader row(size_t i) const {
        if (i >= count_) invalid();
        auto start = offset(i), stop = offset(i + 1);
        return {data_.substr(start, stop - start)};
    }
    // Variable-length keys shared with the lexical string pool. The
    // returned view always refers to the mapping, never the query buffer.
    Reader findRef(std::string_view key, std::string_view pool, std::string_view& stored) const {
        size_t first = 0, last = size();
        while (first < last) {
            size_t i = first + (last - first) / 2;
            auto r = row(i);
            auto text = Reader{pool.substr(r.id(pool.size()))}.block();
            if (text == key) { stored = text; return r; }
            if (text < key) first = i + 1;
            else last = i;
        }
        return {};
    }
    size_t lower(std::string_view key) const {
        size_t first = 0, last = size();
        while (first < last) {
            size_t i = first + (last - first) / 2;
            if (row(i).block() < key) first = i + 1;
            else last = i;
        }
        return first;
    }
    bool contains(std::string_view key) const {
        auto at = lower(key);
        return at != size() && row(at).block() == key;
    }
};

template<class Assoc> auto ordered(const Assoc& table) {
    std::vector<const typename Assoc::value_type*> items;
    items.reserve(table.size());
    for (const auto& row : table) items.push_back(&row);
    std::sort(items.begin(), items.end(), [](const auto* a, const auto* b) {
        return a->first < b->first;
    });
    return items;
}

// During compilation keep the original unordered_map. At runtime its
// backing storage stays empty and lookup operates on sorted records.
struct Index : Map {
    Rows table;
    size_t limit = 0;
    const Index* prefixOf = nullptr;
    void save(Writer& w, bool shortKeysOnly = false) const {
        auto keys = ordered(*this);
        if (shortKeysOnly) {
            keys.erase(std::remove_if(keys.begin(), keys.end(),
                [](auto p) { return p->first.size() > 2; }), keys.end());
        }
        bool narrowIds = true;
        for (auto p : keys) for (auto id : p->second) if (id > UINT16_MAX) narrowIds = false;
        w.byte(narrowIds ? 2 : 4);
        w.rows(keys, [=](Writer& row, const auto* p) {
            row.block(p->first);
            // The builder visits literal prefixes in unordered_map order.
            // Use the same row ordering as a long-prefix range on every STL.
            Ids sorted;
            if (shortKeysOnly) {
                sorted = p->second;
                std::sort(sorted.begin(), sorted.end());
            }
            for (auto id : shortKeysOnly ? sorted : p->second) {
                if (narrowIds) { row.byte(id & 255); row.byte(id >> 8); }
                else row.fixed(narrow(id));
            }
        });
    }
    unsigned width = 0;
    void load(Reader& r, size_t count, const Index* exact = nullptr) {
        width = r.byte();
        if (width != 2 && width != 4) invalid();
        limit = count;
        prefixOf = exact;
        table.read(r);
    }
    void append(Reader row, Ids& out) const {
        if (row.data.size() % width) invalid();
        while (!row.data.empty()) {
            size_t value;
            if (width == 2) {
                auto lo = row.byte();
                value = lo | (uint32_t(row.byte()) << 8);
            } else value = row.fixed();
            if (value >= limit) invalid();
            out.push_back(value);
        }
    }
    Ids lookup(std::string_view key) const {
        // Long literal prefixes share one contiguous range of sorted
        // spellings. Only the hot one- and two-byte buckets are materialized.
        bool range = prefixOf && key.size() > 2;
        const auto& index = range ? *prefixOf : *this;
        Ids out;
        auto& rows = index.table;
        for (size_t i = rows.lower(key); i < rows.size(); ++i) {
            auto row = rows.row(i);
            auto name = row.block();
            if (name.substr(0, key.size()) != key) break;
            if (!range) {
                if (name == key) append(row, out);
                break;
            }
            if (name.size() > key.size()) index.append(row, out);
        }
        if (range) {
            std::sort(out.begin(), out.end());
            out.erase(std::unique(out.begin(), out.end()), out.end());
        }
        return out;
    }
};

// The compiler builds ordinary maps, including stable references to their
// keys. Queries use only find/end, count and at. Each const lookup owns its
// decoded IDs but borrows the stored key from the immutable map or image.
// Never return a view of the caller's temporary input string.
template<class T> struct RefMap {
    std::unordered_map<std::string, T> source;
    Rows keys;
    std::string_view pool;
    size_t limit = 0;

    auto begin() { return source.begin(); }
    auto end() { return source.end(); }
    auto find(const std::string& key) { return source.find(key); }
    T& operator[](const std::string& key) { return source[key]; }
    void emplace(const std::string& key, const T& value) { source.emplace(key, value); }

    void load(Reader& r, std::string_view strings, size_t count) {
        keys.read(r);
        pool = strings;
        limit = count;
    }
    using Match = std::pair<std::string_view, T>;
    std::optional<Match> find(const std::string& key) const {
        if (!keys.size()) {
            const auto it = source.find(key);
            if (it == source.end()) return {};
            return Match{it->first, it->second};
        }
        std::string_view stored;
        auto row = keys.findRef(key, pool, stored);
        if (row.data.empty()) return {};
        T value;
        if constexpr (std::is_same_v<T, size_t>) value = row.id(limit);
        else {
            static_assert(std::is_same_v<T, Ids>);
            for (auto n = row.count(); n; --n) value.push_back(row.id(limit));
        }
        row.finish();
        return Match{stored, std::move(value)};
    }
    auto end() const { return std::nullopt; }
    T at(const std::string& key) const { return find(key).value().second; }
    size_t count(const std::string& key) const {
        if (!keys.size()) return source.count(key);
        std::string_view stored;
        return !keys.findRef(key, pool, stored).data.empty();
    }
};

struct KeySet : std::unordered_set<std::string> {
    Rows rows;
    void save(Writer& w) const {
        std::vector<std::string_view> all(begin(), end());
        std::sort(all.begin(), all.end());
        w.rows(all, [](Writer& item, auto s) { item.block(s); });
    }
    size_t count(const std::string& key) const {
        return rows.size() ? rows.contains(key) : std::unordered_set<std::string>::count(key);
    }
};

// Rows are immutable after first use. References remain valid until the
// lexicon is closed, including across queries from different input contexts.
template<class T> struct Records : std::vector<T> {
    // Publish one immutable pointer per slot. Two simultaneous first
    // readers may decode in parallel. Only the winning value is retained.
    struct Slot {
        std::atomic<const T*> value{nullptr};
        ~Slot() { delete value.load(std::memory_order_relaxed); }
    };
    using Base = std::vector<T>;
    using Decoder = std::function<T(Reader, size_t)>;
    Rows rows;
    std::unique_ptr<Slot[]> slots;
    Decoder decode = nullptr;
    void load(Reader& r, Decoder fn) {
        rows.read(r);
        slots = std::make_unique<Slot[]>(rows.size());
        decode = fn;
    }
    size_t size() const { return decode ? rows.size() : Base::size(); }
    using Base::operator[];
    const T& operator[](size_t i) const {
        if (!decode) return Base::operator[](i);
        if (i >= rows.size()) invalid();
        auto& slot = slots[i].value;
        auto* value = slot.load(std::memory_order_acquire);
        if (!value) {
            auto next = std::make_unique<const T>(decode(rows.row(i), rows.size()));
            if (slot.compare_exchange_strong(value, next.get(), std::memory_order_acq_rel))
                value = next.release();
        }
        return *value;
    }
};
} // namespace tujia::packed
