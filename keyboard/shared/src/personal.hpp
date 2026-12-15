#pragma once
#include <algorithm>
#include <cstddef>
#include <cstdint>
#include <vector>

namespace tujia {
// Hosts select a prefix range in their own storage and enforce private-input
// settings. Return indices only, retaining the host's order for ties.
inline std::vector<int32_t> rankPersonal(const int32_t* counts, std::size_t size) {
    std::vector<int32_t> indices;
    if (!counts || size > INT32_MAX) return indices;
    for (std::size_t i = 0; i < size; ++i)
        if (counts[i] >= 2) indices.push_back(static_cast<int32_t>(i));
    std::stable_sort(indices.begin(), indices.end(),
                     [counts](auto a, auto b) { return counts[a] > counts[b]; });
    return indices;
}
} // namespace tujia
