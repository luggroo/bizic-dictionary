"""Measure one unchanged IPA schema, using the same binaries as residency.py."""
import argparse
import json
from math import ceil
from pathlib import Path
from statistics import median
import subprocess
import sys
import unicodedata

from measure import diff
sys.path.insert(0, str(diff.RIME))
from ipa_corpus import targets


def trial(work, engine, folder, rows):
    folder.mkdir()
    args = diff.probe(work, engine, folder)
    if engine != "session":
        args.append("--continuous")
    readings = []
    with subprocess.Popen(args, cwd=work, env=diff.ENV, text=True, encoding="utf8",
                          stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          stderr=subprocess.PIPE) as proc:
        try:
            for _ in range(6):
                samples = []
                for keys, expected in rows.items():
                    proc.stdin.write(f"bizic_ipa {keys}\n")
                    proc.stdin.flush()
                    response = proc.stdout.readline()
                    if not response:
                        raise RuntimeError((engine, keys, proc.stderr.read()))
                    mode, raw, text, times, *_ = response.rstrip("\n").split("\t")
                    if (mode, raw, unicodedata.normalize("NFD", text)) != ("bizic_ipa", keys, expected):
                        raise AssertionError((engine, keys, expected, response))
                    values = list(map(float, times.rstrip(",").split(",")))
                    if len(values) != len(keys):
                        raise AssertionError((engine, keys, times))
                    samples.extend(values)
                mem = diff.memory(proc.pid)
                samples.sort()
                us = [samples[ceil(len(samples) * q / 100) - 1] for q in (50, 95, 99)]
                readings.append(dict(keys=len(samples), memory_kib=mem, p50_p95_p99_us=us))
        finally:
            proc.stdin.close()
        if proc.wait():
            raise RuntimeError(proc.stderr.read())
        stats = dict(line.split() for line in proc.stderr.read().splitlines())
    return dict(startup_us=float(stats["ready_us"]), first_key_us=float(stats["first_us"]),
                passes=readings)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("baseline", type=Path)
    cli.add_argument("mapped", type=Path)
    cli.add_argument("output", type=Path)
    args = cli.parse_args()
    work, mmap, output = (p.resolve() for p in (args.baseline, args.mapped, args.output))
    output.mkdir()
    rows = targets()
    data = {}
    jobs = [(work, "lua"), (mmap / "mapped", "session"), (mmap / "mapped", "native")]
    for i in range(3):
        for folder, name in jobs[i:] + jobs[:i]:
            report = trial(folder, name, output / f"{name}-{i+1}", rows)
            data.setdefault(name, []).append(report)
            print(i + 1, name, report["passes"][-1], flush=True)
            (output / "ipa.json").write_text(json.dumps(data, indent=2) + "\n")
    for engine, trials in data.items():
        print(engine, "first key, sixth pass per-key (us), RSS/PSS first and sixth (KiB)",
              median(t["first_key_us"] for t in trials),
              [median(t["passes"][-1]["p50_p95_p99_us"][q] for t in trials) for q in range(3)],
              [median(t["passes"][i]["memory_kib"][k] for t in trials)
               for i in (0, -1) for k in ("Rss", "Pss")])


if __name__ == "__main__":
    main()
