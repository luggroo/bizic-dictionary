"""Enumerate real spellings and the specific senses sharing them. Run via test-session.sh."""
import argparse
from hashlib import sha256
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[2]


def eligible():
    records = {}
    for name in ("words", "northern-words"):
        for line in (ROOT / f"shared/bundle/Assets/{name}.tsv").read_text(encoding="utf8").splitlines():
            row = line.split("\t")
            if row[8] == "tujia":
                records[row[0]] = row
    # Match compare.cases() exactly, but also check every eligible ID outside the sample.
    return sorted((r[10], r[11], uid) for uid, r in records.items()
                  if r[11] and all(k.isascii() and k.isalpha() and k.islower() for k in (r[1], r[10])))


def legacy(work, tests):
    # Use the pinned binary and private profile from run.py, only once per key.
    keys = sorted({row[0] for row in tests})
    with TemporaryDirectory() as scratch:
        command = [work / "legacy", work / "profile/bizic-assets", Path(scratch) / "metadata", "--all"]
        result = subprocess.run(command, input="".join(f"bizic {key}\n" for key in keys),
                                encoding="utf8", stdout=subprocess.PIPE, check=True)
    menus = {}
    for key, line in zip(keys, result.stdout.splitlines(), strict=True):
        schema, actual, _, _, *menu = line.split("\t")
        assert schema == "bizic" and actual == key and not len(menu) % 2
        menus[key] = menu[::2]
    return [menus[key].index(text) + 1 if text in menus[key] else 0 for key, text, _ in tests]


def report(rows):
    print(f"{len(rows)} records, {len({row[0] for row in rows})} keys. First / first six / all")
    for i, name in enumerate(("mixed form", "mixed ID", "spelling form", "spelling ID"), start=3):
        counts = (sum(row[i] == 1 for row in rows), sum(1 <= row[i] <= 6 for row in rows),
                  sum(row[i] > 0 for row in rows))
        print(name, *counts)
        assert counts[-1] == len(rows), (name, [row[:3] for row in rows if not row[i]][:10])
    if len(rows[0]) == 8:
        def grade(rank):
            return rank == 1, 1 <= rank <= 6
        print("pinned form", sum(r[-1] == 1 for r in rows), sum(1 <= r[-1] <= 6 for r in rows),
              sum(r[-1] > 0 for r in rows))
        for name, column in (("mixed", 3), ("spelling", 5)):
            worse = [r for r in rows if grade(r[column]) < grade(r[-1])]
            print(name, "regressions", len(worse), sorted({r[0] for r in worse}))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("test")
    parser.add_argument("glosses")
    parser.add_argument("--save", type=Path, help="new TSV of all ranks")
    parser.add_argument("--legacy-work", type=Path, help="trusted run.py build for the pinned Lexicon")
    args = parser.parse_args()
    tests = eligible()
    data = "".join(f"{key}\t{text}\t{uid}\n" for key, text, uid in tests)
    result = subprocess.run([args.test, args.glosses, "--audit-plain"], input=data, encoding="utf8",
                            cwd=ROOT, stdout=subprocess.PIPE, check=True)
    rows = []
    for test, line in zip(tests, result.stdout.splitlines(), strict=True):
        uid, *ranks = line.split("\t")
        assert uid == test[2] and len(ranks) == 4, (test, line)
        rows.append((*test, *map(int, ranks)))
    if args.legacy_work:
        rows = [(*row, rank) for row, rank in zip(rows, legacy(args.legacy_work.resolve(), tests), strict=True)]
    if args.save:
        with args.save.open("x", encoding="utf8") as out:
            print("key\ttarget\tsource\tmixed\tmixedId\tspelling\tspellingId" +
                  ("\tlegacy" if args.legacy_work else ""), file=out)
            for row in rows:
                print(*row, sep="\t", file=out)
    report(sorted(rows, key=lambda row: sha256(row[2].encode()).digest())[:2048])
    report(rows)


if __name__ == "__main__":
    main()
