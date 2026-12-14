"""Build from the pinned tree and this checkout. Use a new directory outside Git."""
import argparse
from hashlib import sha256
import json
import os
import platform
from pathlib import Path
import shutil
import subprocess
import sys
import time
from zipfile import ZipFile

from compare import cases, compare, inspect_pages, read_traces

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
RIME = ROOT / "keyboard/rime"
SRC = ROOT / "keyboard/shared/src"
BASE = "f099983b639a8e76c949a78e26cb5890f6dad0cd"
CXX = os.getenv("CXX", "g++")
TARGET = subprocess.check_output([CXX, "-dumpmachine"], text=True).strip()
PLUGIN = Path(os.getenv("RIME_PLUGIN_DIR", f"/usr/lib/{TARGET}/rime-plugins"))
DATA = Path(os.getenv("RIME_DATA_DIR", "/usr/share/rime-data"))
# This four-way comparison always needs TSV for the pinned Lexicon.
# memory/measure.py builds the mapped probe in a separate directory.
ENV = dict(os.environ, PYTHONDONTWRITEBYTECODE="1", BIZIC_PACKED="0",
           LD_LIBRARY_PATH=os.pathsep.join(filter(None, [str(PLUGIN), os.getenv("LD_LIBRARY_PATH")])))


def build(work):
    stats = {}
    def step(name, *args):
        start = time.perf_counter()
        subprocess.run(args, cwd=work, check=True, env=ENV)
        stats[name] = round(time.perf_counter() - start, 3)
        print(name, stats[name], "s", flush=True)

    old = work / "pinned"
    old.mkdir()
    reference = Path(os.getenv("BIZIC_BASE_GIT", ROOT)).resolve()
    for name in ("lexicon.cpp", "lexicon.hpp", "handwords.hpp"):
        (old / name).write_bytes(subprocess.check_output(
            ["git", "show", f"{BASE}:keyboard/shared/src/{name}"], cwd=reference))
    compiler = (CXX, "-std=c++17", "-O2")
    step("legacy", *compiler, "-DLEGACY", "-I", old, HERE / "core.cpp", old / "lexicon.cpp", "-o", "legacy")
    step("package", sys.executable, RIME / "package.py", work)
    with ZipFile(next(work.glob("Bizic-Desktop-*.zip"))) as archive:
        archive.extractall(work / "profile")
    shared = work / "shared"
    shared.mkdir()
    for source in DATA.glob("*.yaml"):
        shutil.copyfile(source, shared / source.name)
    # Start in a neutral schema. Neither probe should load the other plugin.
    default = shared / "default.yaml"
    text = default.read_text()
    start = text.index("schema_list:")
    default.write_text(text[:start] + "schema_list: [{schema: existing}]" + text[text.index("\n\n", start):])
    (shared / "existing.schema.yaml").write_text(
        "schema: {schema_id: existing, name: Existing, version: '1.0'}\nengine: {processors: [ascii_composer]}\n")
    step("plugin", "bash", RIME / "native/build.sh", work, work / "profile")
    step("deploy", "rime_deployer", "--build", "profile", "shared", "profile/build")
    step("session", *compiler, "-DBIZIC_EXPERIMENT=1", "-I", SRC, HERE / "core.cpp", SRC / "lexicon.cpp", SRC / "session.cpp",
         "-o", "session")
    for mode, module in (("lua", PLUGIN / "librime-lua.so"), ("native", work / "librime-bizic.so")):
        step(mode, *compiler, *(["-DNATIVE"] if mode == "native" else []), HERE / "rime.cpp",
             "-Wl,--no-as-needed", "-Wl,-rpath,$ORIGIN", "-lrime", module, "-o", mode)
    (work / "build.json").write_text(json.dumps(stats, indent=2))


def probe(work, name, results):
    if name in ("native", "lua"):
        profile = results / (name + "-profile")
        profile.mkdir()
        # Share only the deployed schema files and the mode's read-only
        # data. Sharing user.yaml would carry selection across processes.
        for entry in ("build", "lua" if name == "lua" else "bizic-assets"):
            (profile / entry).symlink_to(work / "profile" / entry)
        return [work / name, work / "shared", profile]
    return [work / name, work / "profile/bizic-assets", results / f"{name}.metadata.tsv"]


def memory(pid):
    values = {}
    for file in ("smaps_rollup", "status"):
        for line in Path(f"/proc/{pid}/{file}").read_text().splitlines():
            name, _, rest = line.partition(":")
            if name in ("Rss", "Pss", "Pss_File", "Private_Dirty", "VmHWM"):
                values[name] = int(rest.split()[0])
    if not {"Rss", "Pss", "VmHWM"} <= values.keys():
        raise RuntimeError("Need readable Linux smaps_rollup and status")
    return values


def timed(work, name, results, inputs):
    args = probe(work, name, results)
    checkpoints = {}
    log = results / f"{name}.log"
    with (results / f"{name}.tsv").open("w") as out, log.open("w") as err:
        with subprocess.Popen(args, cwd=work, env=ENV, text=True, stdin=subprocess.PIPE,
                              stdout=subprocess.PIPE, stderr=err) as proc:
            try:
                for index, keys in enumerate(inputs, 1):
                    proc.stdin.write(keys)
                    proc.stdin.flush()
                    line = proc.stdout.readline()
                    if not line:
                        raise RuntimeError((name, index, log.read_text()))
                    out.write(line)
                    if index in (1, len(inputs) // 2, len(inputs)):
                        # The probe is waiting for its next line, before EOF
                        # causes it to write metadata or release its lexicon.
                        checkpoints[index] = memory(proc.pid)
            finally:
                proc.stdin.close()
            if proc.wait():
                raise RuntimeError(log.read_text())
    print(name, log.read_text().strip(), checkpoints, flush=True)
    return checkpoints


def run(work, tests, results, order):
    results.mkdir()
    inputs = [f"{t.schema} {t.key}\n" for t in tests]
    (results / "keys.txt").write_text("".join(inputs))
    samples = {name: timed(work, name, results, inputs) for name in order}
    (results / "memory-kib.json").write_text(json.dumps(samples, indent=2) + "\n")
    # Keep full-list inspection out of first-page latency measurements.
    pages = results / "all-pages"
    pages.mkdir()
    for name in order:
        traces, _ = read_traces(results, name, tests)
        extra = inspect_pages(tests, traces)
        keys = "".join(f"{t.schema} {t.key}\n" for t in extra)
        (pages / f"{name}.keys").write_text(keys)
        args = probe(work, name, pages) + ["--all"]
        with (pages / f"{name}.tsv").open("w") as out:
            status = subprocess.run(args, cwd=work, env=ENV, input=keys, text=True,
                                    stdout=out, stderr=subprocess.PIPE, check=True)
            (pages / f"{name}.log").write_text(status.stderr)
    compare(results, tests)
    return samples


def benchmark(work, samples, output, rounds):
    tests = cases(samples)
    order = ("legacy", "session", "native", "lua")
    measured = []
    for i in range(rounds):
        results = output.with_name(output.name + f"-{i+1}") if i else output
        # Rotate the first probe without sharing a writable user profile.
        checkpoints = run(work, tests, results, order[i % 4:] + order[:i % 4])
        digest = sha256((results / "details.jsonl").read_bytes()).hexdigest()
        summary = json.loads((results / "summary.json").read_text())
        metrics = summary.pop("metrics")
        if not i:
            paths = [work / name for name in order] + [work / "librime-bizic.so"]
            paths += sorted(work.glob("*.zip")) + sorted((work / "profile/bizic-assets").glob("*"))
            report = dict(legacy=BASE, platform=platform.platform(), compiler=subprocess.check_output(
                [CXX, "--version"], text=True).splitlines()[0], cases=len(tests),
                input_sha256=sha256((results / "keys.txt").read_bytes()).hexdigest(),
                details_sha256=digest, size_bytes={p.name: p.stat().st_size for p in paths},
                quality=summary, measurements=measured)
        if digest != report["details_sha256"] or summary != report["quality"]:
            raise RuntimeError(f"nondeterministic candidates or selections at round {i+1}")
        measured.append(dict(round=i+1, metrics=metrics, memory_kib=checkpoints))
        (output / "benchmark.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("work", type=Path)
    parser.add_argument("--samples", type=int, default=2048, help="number of lexemes, two queries each")
    parser.add_argument("--repeat-to", type=Path, help="reuse a trusted prior build, write traces to a fresh directory")
    parser.add_argument("--rounds", type=int, default=1, help="new processes and profiles each round")
    args = parser.parse_args()
    if args.rounds < 1:
        parser.error("rounds must be positive")
    folder = args.work.resolve()
    if args.repeat_to:
        benchmark(folder, args.samples, args.repeat_to.resolve(), args.rounds)
    else:
        folder.mkdir(parents=True)
        build(folder)
        benchmark(folder, args.samples, folder / "results", args.rounds)
