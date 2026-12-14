"""Validate the paired emulator experiment before reporting any percentiles."""
import json
import math
import re
import statistics
import sys
from pathlib import Path


def measure(folder):
    data = (folder / "guest.log").read_text(encoding="utf8")
    samples = {}
    for key, index, ms in re.findall(r"INSTRUMENTATION_STATUS: sample=(\w+),(\d+),([\d.]+)", data):
        values = samples.setdefault(key, [])
        if len(values) != int(index):
            raise ValueError(f"{folder}: repeated or missing {key} measurement {index}")
        values.append(float(ms))
    if ("INSTRUMENTATION_RESULT: outcome=PASS" not in data or
            "INSTRUMENTATION_CODE: -1" not in data or "INSTRUMENTATION_STATUS: missing=" in data):
        raise ValueError(f"{folder}: invalid run, see guest.log")
    for key, n in (("cold_visible", 1), ("cold_lexical", 1), ("warm_visible", 2),
                   ("choice_text", 32), ("choice_draw", 32), ("letter_text", 32), ("letter_draw", 32)):
        if len(samples.get(key, [])) != n:
            raise ValueError(f"{folder}: expected {n} observations for {key}")
    for prefix in ("choice", "letter"):
        if any(t > d for t, d in zip(samples[prefix + "_text"], samples[prefix + "_draw"])):
            raise ValueError(f"{folder}: text updated after draw")
    metrics = {}
    for name, values in samples.items():
        if len(values) < 32:
            metrics[name + "_ms"] = statistics.median(values)
        else:
            for q in (50, 95, 99):
                metrics[f"{name}_p{q}_ms"] = sorted(values)[math.ceil(q * len(values) / 100) - 1]
    for name, kb in re.findall(r"TOTAL (PSS|RSS):\s*([\d,]+)", data):
        metrics[name + "_KiB"] = int(kb.replace(",", ""))
    return metrics


def compare(root):
    result = {}
    environments = set()
    builds = {}
    for variant in ("legacy", "keyboard"):
        trials = []
        for i in (1, 2, 3):
            folder = root / f"perf-{variant}-{i}"
            trials.append(measure(folder))
            device = (folder / "device.txt").read_text(encoding="utf8").splitlines()
            app, fixture = (line.split()[0] for line in device[-2:])
            if not all(re.fullmatch("[a-f0-9]{64}", x) for x in (app, fixture)):
                raise ValueError("Missing APK identity")
            environments.add((*device[:-2], fixture))
            if builds.setdefault(variant, app) != app:
                raise ValueError("APK changed between trials")
        if any(t.keys() != trials[0].keys() for t in trials):
            raise ValueError("Inconsistent metrics")
        result[variant] = dict(apk_sha256=builds[variant], trials=trials, median={
            k: statistics.median(t[k] for t in trials) for k in trials[0]
        })
    if len(environments) != 1 or len(set(builds.values())) != 2:
        raise ValueError("Experiment requires one emulator, one fixture and two distinct APKs")
    return result


if __name__ == "__main__":
    print(json.dumps(compare(Path(sys.argv[1])), indent=2))
