#pragma once

#include <rime/candidate.h>
#include "session.hpp"

namespace bizic {

// Stored on the item, never in Rime's public comment or a map keyed by text.
class Candidate final : public rime::Candidate {
public:
    Candidate(size_t offset, tujia::Choice value)
        : rime::Candidate("bizic", offset + value.start, offset + value.end),
          choice(std::move(value)) {}

    const std::string& text() const override { return choice.text; }
    std::string comment() const override {
        std::string label = choice.shortMeaning;
        if (choice.composed) label += " · 组合";
        if (choice.source == "completion") label = "↗ " + label;
        return label.empty() ? label : " " + label;
    }

    const tujia::Choice choice;
};

} // namespace bizic
