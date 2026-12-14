"""Check visible Tujia spelling and gloss, allowing several IDs with one rendering."""

import sys
from collections import defaultdict
from pathlib import Path

folder = Path(sys.argv[1])
expected = defaultdict(set)
for row in (folder / "ov.tsv").read_text().splitlines():
    key, gloss, word, source, ids = row.split("\t")
    expected[key].add((word, gloss))
for engine in ("core", "rime"):
    first = 0
    tested = set()
    for row in (folder / engine).read_text().splitlines():
        code, *fields = row.split("\t")
        key = code.split()[-1]
        candidates = []
        for field in fields:
            if "|" not in field:
                continue
            word, gloss, *_ = field.split("|")
            candidates.append((word, gloss.strip().removesuffix(" · 组合")))
        missing = expected[key].difference(candidates)
        if missing:
            raise AssertionError((engine, key, missing))
        first += candidates[0] in expected[key]
        tested.add(key)
    assert tested == set(expected)
    print(engine, len(tested), "covered,", first, "ranked first")
