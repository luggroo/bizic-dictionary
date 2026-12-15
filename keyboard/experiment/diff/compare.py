"""Score replay traces without deriving lexeme identity from committed text."""
from collections import Counter, defaultdict
from dataclasses import asdict, dataclass
from hashlib import sha256
from itertools import combinations
import json
import math
from pathlib import Path
import subprocess
import sys

HERE = Path(__file__).resolve().parent
KEYBOARD = HERE.parents[1]
RIME = KEYBOARD / "rime"
sys.path.insert(0, str(KEYBOARD / "tools"))
from ov_phrases import compile_phrases, render


@dataclass
class Case:
    suite: str
    schema: str
    key: str
    # An acceptable target is a (surface, optional exact short gloss) pair.
    targets: list
    ref: str = ""
    notes: tuple = ()


def cases(samples):
    def rows(path):
        for line in path.read_text().splitlines():
            if line and not line.startswith("#"):
                yield line.split("\t")

    pr = json.loads(subprocess.check_output([sys.executable, RIME / "verify.py", "--cases"]))
    # Preserve the pre-#118 targets verbatim so the deliberate IPA changes
    # remain visible. Current authoritative expectations are checked separately.
    old = [json.loads(line) for line in (HERE / "pr117.jsonl").read_text().splitlines()]
    checks = [Case("pr115", schema, key, [(text, "")], notes=tuple(notes))
              for schema, key, text, notes in old]
    baseline = (RIME / "comparison-keys.txt").read_text().splitlines()
    assets = KEYBOARD / "shared/bundle/Assets"
    records = {r[0]: r for name in ("words", "northern-words")
               for r in rows(assets / f"{name}.tsv") if r[8] == "tujia"}
    verbs = {r[0] for r in rows(KEYBOARD / "app/src/main/assets/verb-hosts.tsv") if r[3] == "1"}
    targets = defaultdict(list)
    for p in compile_phrases(records, verbs):
        pair = (render(p, records, 11), p.label)
        if pair not in targets[p.code]:
            targets[p.code].append(pair)
    assert (len(old), len(pr), len(targets), len(baseline)) == (99, 142, 480, 60)
    checks += [Case("ov", "bizic", key, pairs) for key, pairs in targets.items()]
    checks += [Case("baseline", "bizic", key, []) for key in baseline]
    checks += [Case("manual", mode, key, [(word, "")], ref)
               for mode, key, word, ref in rows(HERE / "manual.tsv")]
    # Sample eligible attested entries independently of engine results. Require
    # both Ye and plain inputs to be typable by all four ASCII spellers.
    eligible = [rid for rid, r in records.items()
                if r[11] and all(k.isascii() and k.isalpha() and k.islower() for k in (r[1], r[10]))]
    assert 0 < samples <= len(eligible)
    for rid in sorted(eligible, key=lambda x: sha256(x.encode()).digest())[:samples]:
        row = records[rid]
        checks.append(Case("ye", "bizic_ye", row[1], [(row[1], "")], rid))
        checks.append(Case("plain", "bizic", row[10], [(row[11], "")], rid))
    if samples == 2048:
        original = "".join(f"{t.schema} {t.key}\n" for t in checks)
        assert len(checks) == 4753
        assert sha256(original.encode()).hexdigest() == "0742f4e42c7d6acdb98d4adcf9b15594b887afaf3a662e741eb8d7408b8b520f"
    checks += [Case("pr118", schema, key, [(text, "")], notes=tuple(notes))
               for schema, key, text, notes in pr]
    return checks


def read_traces(folder, engine, tests):
    traces, times = [], []
    lines = (folder / f"{engine}.tsv").read_text().splitlines()
    for case, line in zip(tests, lines, strict=True):
        schema, key, commit, latency, *fields = line.split("\t")
        assert (schema, key) == (case.schema, case.key) and len(fields) % 2 == 0
        measurements = [float(v) for v in latency.rstrip(",").split(",")]
        assert len(measurements) == len(key)
        if case.suite in ("ye", "plain", "ov", "baseline"):
            times.extend(measurements)
        menu = [(t, g.strip()) for t, g in zip(fields[::2], fields[1::2])]
        ranks = []
        for text, gloss in case.targets:
            rank = next((i for i, (t, g) in enumerate(menu, 1)
                         if t == text and (not gloss or g.removesuffix("‹组›") == gloss)), 0)
            ranks.append(rank)
        trace = {"commit": commit, "menu": menu}
        if case.targets:
            trace["rank"] = min(filter(bool, ranks), default=0)
            trace["covered"] = all(ranks)
            trace["selected"] = any(commit == t for t, _ in case.targets)
            if case.suite in ("pr115", "pr118"):
                before = "\t".join(t + "|" + g for t, g in menu)
                trace["pr_check"] = trace["selected"] and all(s in before for s in case.notes)
            if engine == "legacy" and schema in ("bizic_phone", "bizic_ipa"):
                trace["unsupported"] = True
        traces.append(trace)
    times.sort()
    metrics = {"keys": len(times), **{f"p{p}_us": times[math.ceil(len(times)*p/100)-1]
                                     for p in (50, 95, 99)}}
    for line in (folder / f"{engine}.log").read_text().splitlines():
        key, _, value = line.partition(" ")
        if key in ("ready_us", "first_us", "peak_kib"):
            metrics[key] = float(value)
        else:
            raise RuntimeError((engine, line))
    assert len(metrics) == 7
    return traces, metrics


def classify(a, b):
    if "unsupported" in a or "unsupported" in b:
        return "unsupported"
    if a == b:
        return "same"
    if "rank" in a:
        # Compare the #115 commit and annotation expectation first. Else compare
        # top-1, then coverage of every target on the first page.
        def grade(t):
            return (t.get("pr_check"), t["rank"] == 1, t["covered"], t["selected"])
        if grade(a) < grade(b):
            return "improved"
        if grade(a) > grade(b):
            return "regressed"
    return "unverified"


def page_indices(tests, traces):
    # A first-page hit proves reachability. Always enumerate complete OV
    # menus, plus every nontrivial miss, in a separate, untimed process.
    return [i for i, (case, trace) in enumerate(zip(tests, traces, strict=True))
            if case.suite == "ov" or (case.suite in ("manual", "ye", "plain")
                                      and not trace.get("unsupported") and not trace["covered"])]


def compare(folder, tests):
    engines = ("legacy", "session", "lua", "native")
    traces, metrics = {}, {}
    scores = {name: defaultdict(Counter) for name in engines}
    changes = defaultdict(Counter)
    for name in engines:
        traces[name], metrics[name] = read_traces(folder, name, tests)
        for case, trace in zip(tests, traces[name]):
            counts = scores[name][case.suite]
            counts["total"] += 1
            if trace.get("unsupported"):
                counts["unsupported"] += 1
            elif case.targets:
                counts["top1"] += trace["rank"] == 1
                counts["top6"] += trace["rank"] > 0
                counts["covered"] += trace["covered"]
                counts["selected"] += trace["selected"]
                if case.suite in ("pr115", "pr118"):
                    counts["pr_check"] += trace["pr_check"]
    # Exact homophones can fill the six visible slots. Require all targets on
    # the actual menus and detect any new displacement beyond the first page.
    full_ranks = {}
    for name in engines:
        extra = page_indices(tests, traces[name])
        pages, _ = read_traces(folder / "all-pages", name, [tests[i] for i in extra])
        by_index = dict(zip(extra, pages, strict=True))
        full_ranks[name] = []
        for i, (case, short) in enumerate(zip(tests, traces[name], strict=True)):
            long = by_index.get(i, short)
            full_ranks[name].append(long.get("rank"))
            if case.suite not in ("ov", "manual", "ye", "plain") or short.get("unsupported"):
                continue
            assert short["menu"] == long["menu"][:6], (name, case.key)
            if name != "legacy" and case.suite == "ov" and not short["covered"]:
                assert len(short["menu"]) == 6 and all("‹组›" not in g for _, g in short["menu"]), (name, case.key)
            if case.suite == "ov":
                # Record both coverage of every spelling and coverage of
                # every requested sense by at least one attested target.
                shown = {(t, g.removesuffix("‹组›")) for t, g in short["menu"]}
                senses = {g for t, g in case.targets}
                visible = {g for t, g in case.targets if (t, g) in shown}
                scores[name]["ov"]["first_page_senses"] += senses == visible
                if name != "legacy" and case.key == "qima":
                    # Six riding variants cannot share six slots with the
                    # four other readings. Check their exact places on both
                    # pages, including their order and the space commit.
                    menu = long["menu"]
                    assert short["commit"] == "jì" and len(case.targets) == 6
                    assert menu[:2] + menu[6:10] == case.targets, (name, menu)
                    assert set(menu[2:6]) == {("qīmā", "起码"), ("qímā", "怎么"),
                                              ("qímà", "何不"), ("qímàniě", "气马")}, (name, menu)
            counts = scores[name][case.suite]
            counts["all_pages"] += long["covered"]
            counts["any_page"] += long["rank"] > 0
    history = defaultdict(Counter)
    regressions = []
    with (folder / "details.jsonl").open("w") as out:
        for i, case in enumerate(tests):
            record = {name: traces[name][i] for name in engines}
            labels = {}
            for a, b in combinations(engines, 2):
                pair = f"{a}-{b}"
                labels[pair] = classify(record[a], record[b])
                changes[pair][labels[pair]] += 1
                if case.suite != "pr118":
                    history[pair][labels[pair]] += 1
            if case.suite == "plain" and labels["legacy-session"] == "regressed":
                regressions.append((case.key, case.ref, record["session"]["rank"]))
            if case.suite in ("ov", "manual", "ye", "plain"):
                for name in engines:
                    record[name]["full_rank"] = full_ranks[name][i]
            print(json.dumps(dict(case=asdict(case), labels=labels, **record), ensure_ascii=False), file=out)
    old, new = [(folder / f"{name}.metadata.tsv").read_text().splitlines() for name in engines[:2]]
    errors = [a.split("\t")[0] for a, b in zip(old, new, strict=True) if a != b]
    metadata = dict(cases=len(old), candidates=sum(int(a.split("\t")[1]) for a in old), differences=errors)
    report = dict(scores=scores, changes=changes, historic_changes=history,
                  plain_regressions=regressions, metrics=metrics, metadata=metadata)
    (folder / "summary.json").write_text(json.dumps(report, indent=2) + "\n")
    for k, v in report.items():
        print(k, json.dumps(v))
    # Write the diagnostics before failing so a new discrepancy can be replayed.
    assert metadata["cases"] == 18 and not errors, errors
    for name in ("lua", "session", "native"):
        # #118 replaced the seven dictionary-IPA targets and retired
        # five uppercase key sequences. Fail on any other historical miss.
        old_misses = {(c.schema, c.key) for c, t in zip(tests, traces[name])
                      if c.suite == "pr115" and not t["pr_check"]}
        expected = {("bizic_phone", k) for k in ("ngaf", "chidongxi", "chirou", "chirou-lie", "gaf", "chi", "chifan")}
        expected.update(("bizic_ipa", k) for k in ("Na24", "tCHa55", "CI21", "Qa51", "tCHa55Na24"))
        assert old_misses == expected, (name, "pr115", old_misses ^ expected)
        assert scores[name]["pr118"]["pr_check"] == 142, (name, "pr118")
        assert scores[name]["ov"]["all_pages"] == 480, (name, "all-pages")
        later = {"chitang", "naxie", "zhaoji"}
        if name != "lua":
            later.update(("duxin", "yangyang"))
        missed = {case.key for case, tr in zip(tests, traces[name]) if case.suite == "ov" and not tr["covered"]}
        assert missed - {"qima"} <= later, (name, "first-page", missed - later)
        assert scores[name]["ov"]["first_page_senses"] >= 480 - len(later)
    for name in ("session", "native"):
        assert scores[name]["manual"]["selected"] == 18, (name, "manual")
    assert changes["session-native"]["same"] == len(tests), changes["session-native"]
    # "wo" is deliberately ambiguous. The fixed reverse case requires
    # ngá first. Keep measuring the plain target wō and require it second.
    assert set(regressions) <= {("wo", "stedt-rn-288979", 2)}, regressions
    if scores["session"]["plain"]["total"] == 2048:
        before = json.loads((HERE / "integration-summary.json").read_text())["scores"]
        for name in engines:
            for suite in ("ye", "plain", "ov", "manual"):
                for metric in ("top1", "top6", "covered", "selected"):
                    if name != "legacy" and suite == "ov" and metric == "covered":
                        # This historical metric required every variant to be
                        # visible. Only the verified qima split may lose one.
                        assert scores[name][suite][metric] >= before[name][suite][metric] - 1
                    else:
                        assert scores[name][suite][metric] >= before[name][suite][metric], (name, suite, metric)
        assert scores["session"]["plain"]["top1"] >= 1259
        assert scores["session"]["plain"]["top6"] >= 2039
        for name in engines:
            for suite in ("ye", "plain"):
                assert scores[name][suite]["all_pages"] == 2048, (name, suite)
        assert metadata["candidates"] == 389, metadata
