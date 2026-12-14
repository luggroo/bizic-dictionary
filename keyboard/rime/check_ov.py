"""Check visible Tujia spelling and gloss, allowing several IDs with one rendering."""

import sys
from collections import defaultdict
from pathlib import Path

folder = Path(sys.argv[1])
targets = defaultdict(set)
for row in (folder / "ov.tsv").read_text().splitlines():
    key, gloss, word, source, ids = row.split("\t")
    targets[key].add((word, gloss, source))
for engine in ("core", "rime"):
    expected = {
        key: {(word, gloss + ("‹组›" if engine == "rime" and source == "composed" else ""))
              for word, gloss, source in rows}
        for key, rows in targets.items()
    }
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
            candidates.append((word, gloss.strip()))
        missing = expected[key].difference(candidates)
        if missing:
            raise AssertionError((engine, key, missing))
        first += candidates[0] in expected[key]
        tested.add(key)
    assert tested == set(expected)
    print(engine, len(tested), "covered,", first, "ranked first")
