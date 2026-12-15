"""Compare before/after 'probe --all' output for every standard package key."""

import argparse
from collections import Counter
from pathlib import Path


def keys(folder):
    codes = set()
    for path in (folder / "lua").glob("bizic_idx_*.lua"):
        for line in path.read_text(encoding="utf8").splitlines():
            if "\t" in line:
                codes.add(line.split("\t", 1)[0])
    assert "qima" in codes
    return ["bizic " + code for code in sorted(codes)]


def page(row):
    return {item.split("|", 1)[1].strip() for item in row[:6]}


def check(queries, before, after):
    changes = Counter()
    for query, a, b in zip(queries, before, after, strict=True):
        key, *old, commit = a.rstrip("\n").split("\t")
        other, *new, result = b.rstrip("\n").split("\t")
        assert key == other == query and commit.startswith("=") and commit == result, query
        if old == new:
            continue
        assert old[:2] == new[:2] and Counter(old) == Counter(new), query
        assert len(page(old)) == 1 and page(old) < page(new), query
        changes[len(page(new))] += 1
    assert changes, "expected at least the qima menu to change"
    print(len(queries), "inputs,", sum(changes.values()), "changed pages by gloss count", dict(changes))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("profile", type=Path, help="unpacked Desktop package")
    parser.add_argument("--compare", type=Path, nargs=2, metavar=("BEFORE", "AFTER"))
    args = parser.parse_args()
    queries = keys(args.profile)
    if args.compare:
        with args.compare[0].open(encoding="utf8") as old, args.compare[1].open(encoding="utf8") as new:
            check(queries, old, new)
    else:
        print("\n".join(queries))
