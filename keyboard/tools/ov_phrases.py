"""Compile input-only OV suggestions. The source dictionary is never modified."""

import re
from collections import defaultdict
from dataclasses import dataclass
from pathlib import Path


@dataclass(frozen=True)
class Phrase:
    code: str
    label: str
    ids: tuple
    source: str


def compile_phrases(records, hosts, frames=None):
    frames = frames or Path(__file__).parent / "data/ov-frames.tsv"
    nouns, verbs = defaultdict(list), []
    gloss_ids = defaultdict(list)
    for rid, row in records.items():
        if row[1].startswith("-"):
            continue
        for g in dict.fromkeys([row[9]] + re.split("[；;，、,/／]", row[3])):
            h = re.split("[（(]", g)[0].strip()
            if h and rid not in gloss_ids[h]:
                gloss_ids[h].append(rid)
    for line in frames.read_text(encoding="utf-8").splitlines():
        if not line or line.startswith("#"):
            continue
        kind, rid, g, py, *groups = line.split()
        if rid not in gloss_ids[g] or (kind == "verb" and rid not in hosts):
            raise ValueError(f"Invalid source sense or verb {rid} {g}")
        if kind == "verb":
            verbs.append((rid, g, py, groups[0].split(",")))
        else:
            nouns[kind].append((rid, g, py))
    # One lexical sense per role. A Mandarin homophone is not a synonym.
    groups = defaultdict(dict)
    for v, vg, vpy, objects in verbs:
        for category in objects:
            if not nouns[category]:
                raise ValueError(category)
            for o, og, opy in nouns[category]:
                key, label = vpy + opy, vg + og
                if label in groups[key]:
                    raise ValueError(f"Ambiguous frame for {label}")
                groups[key][label] = (o, v)
    for key, senses in groups.items():
        attested = [
            Phrase(key, g, (rid,), "dictionary") for g in senses for rid in gloss_ids[g]
        ]
        if attested:
            yield from attested
        else:
            for g, ids in senses.items():
                yield Phrase(key, g, ids, "composed")
    # Han–Tujia dictionary p. 85. This is an input alias, not a new definition.
    rid = "han-tujia-85-f8914bb80cee28"
    if rid not in gloss_ids["吃食"]:
        raise ValueError("Check 吃食 alias")
    if gloss_ids["吃东西"]:
        for i in gloss_ids["吃东西"]:
            yield Phrase("chidongxi", "吃东西", (i,), "dictionary")
    else:
        yield Phrase("chidongxi", "吃东西", (rid,), "alias")


def render(phrase, records, col):
    return " ".join(records[i][col] for i in phrase.ids)
