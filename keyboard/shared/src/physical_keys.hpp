#pragma once
#include "language_rules_data.hpp"
#include <algorithm>
#include <cstddef>
#include <string>

namespace tujia {

// One uncommitted ASCII segment. The host owns keycodes, focus, commit
// and pass-through. Backspace always undoes one raw key, even inside "ng:".
class PhysicalKeys {
public:
    explicit PhysicalKeys(bool direct = true) : direct_(direct) {}

    bool insert(char key) {
        using namespace rules::detail;
        const auto alphabet = direct_ ? (raw_.empty() ? ipaInitials : ipaKeys) : spellingKeys;
        if (raw_.size() >= 512 || alphabet.find(key) == alphabet.npos) return false;
        raw_ += key;
        selected_ = 0;
        return true;
    }
    bool backspace() {
        if (raw_.empty()) return false;
        raw_.pop_back();
        selected_ = 0;
        return true;
    }
    // Tab/Down and Shift+Tab/Up clamp at either end like Rime's selector.
    void move(int delta, std::size_t count) {
        if (!count) { selected_ = 0; return; }
        selected_ = std::min(selected_, count - 1);
        if (delta < 0) selected_ -= std::min(selected_, std::size_t(0) - std::size_t(delta));
        else selected_ += std::min(count - 1 - selected_, std::size_t(delta));
    }
    void clear() { raw_.clear(); selected_ = 0; }
    const std::string& input() const { return raw_; }
    std::size_t index() const { return selected_; }
private:
    bool direct_;
    std::string raw_;
    std::size_t selected_ = 0;
};
} // namespace tujia
