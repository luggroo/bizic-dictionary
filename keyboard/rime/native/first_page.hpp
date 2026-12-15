#pragma once
#include "session.hpp"
#include <algorithm>
#include <string>
#include <unordered_set>
#include <vector>

namespace bizic {

// Rime presentation only. Intervene only if one gloss occupies the entire
// first page. A mixed page can contain several useful tones of the same word.
inline void diversify(std::vector<tujia::Choice>& menu, int pageSize, int variants) {
    if (pageSize < 2 || variants <= 0 || menu.size() <= size_t(pageSize)) return;
    const auto page = size_t(pageSize);
    const auto word = [](const tujia::Choice& c) {
        return !c.composed && !c.shortMeaning.empty() &&
               c.rankReason != "alternate-sense" &&
               (c.source == "dictionary" || c.source == "reverse" || c.source == "alias");
    };
    const auto& first = menu.front().shortMeaning;
    size_t slot = std::min(size_t(variants), page - 1);
    for (size_t i = 0; i < page; ++i) {
        if (!word(menu[i]) || menu[i].shortMeaning != first) return;
        // A learned first choice still leaves space for other senses.
        // Never move a learned variant out of its preferred position.
        if (menu[i].rankReason == "learned") slot = std::max(slot, i + 1);
    }

    // Visit the tail once. Move a whole Choice, including IDs and spans,
    // leaving all displaced variants in their original relative order.
    std::unordered_set<std::string> seen{first};
    for (size_t i = page; i < menu.size() && slot < page; ++i) {
        if (!word(menu[i]) || !seen.insert(menu[i].shortMeaning).second) continue;
        std::rotate(menu.begin() + slot, menu.begin() + i, menu.begin() + i + 1);
        ++slot;
    }
}

} // namespace bizic
