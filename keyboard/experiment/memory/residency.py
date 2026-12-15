"""Repeat the same six verified Linux probes without restarting between passes."""
import argparse
import json
from pathlib import Path
from statistics import median
from time import monotonic

from measure import cases, replay


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("baseline", type=Path, help="trusted full diff/run.py work tree")
    cli.add_argument("mapped", type=Path, help="trusted measure.py work tree")
    cli.add_argument("output", type=Path)
    cli.add_argument("--passes", type=int, default=6)
    cli.add_argument("--rounds", type=int, default=3)
    args = cli.parse_args()
    if args.passes < 2 or args.rounds < 1:
        cli.error("need at least two passes in each fresh process")
    base, mapped, output = (p.resolve() for p in (args.baseline, args.mapped, args.output))
    tests = cases(2048)
    if len(tests) != 4895 or (base / "results/keys.txt").read_text() != "".join(
            f"{t.schema} {t.key}\n" for t in tests):
        raise ValueError("The reference must use the default full corpus")
    output.mkdir()
    jobs = [(base, name) for name in ("legacy", "session", "native", "lua")]
    jobs.extend((mapped / "mapped", name) for name in ("native", "session"))
    values = {}
    for trial in range(args.rounds):
        for work, engine in jobs[trial:] + jobs[:trial]:
            label = engine if work == base else "mapped-" + engine
            start = monotonic()
            row = replay(work, engine, output / f"{label}-{trial+1}", base, tests, args.passes)
            snapshots = row["first_and_passes_kib"]
            elapsed = round(monotonic() - start, 3)
            values.setdefault(label, []).append(dict(seconds=elapsed, readings_kib=snapshots))
            print(trial + 1, label, elapsed, snapshots[1], snapshots[-1], flush=True)
            (output / "residency.json").write_text(json.dumps({
                "requests_per_pass": len(tests), "passes": args.passes, "processes": values,
            }, indent=2) + "\n")
    for label, trials in values.items():
        print(label, *[median(t["readings_kib"][i][key] for t in trials)
                       for i, key in [(1, "Rss"), (-1, "Rss"), (1, "Pss"), (-1, "Pss"), (-1, "VmHWM")]])


if __name__ == "__main__":
    main()
