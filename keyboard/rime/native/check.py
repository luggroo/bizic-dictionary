"""Run the same test vectors through librime in an isolated, disposable profile."""

import argparse
import os
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

HERE = Path(__file__).resolve().parent
RIME = HERE.parent
TOOLS = RIME.parent / "tools"


def check(args, root):
    env = dict(os.environ, PYTHONUTF8="1", PYTHONDONTWRITEBYTECODE="1")
    env.pop("BIZIC_TEST_PLUGIN", None)
    if args.mode == "explicit":
        env["BIZIC_TEST_PLUGIN"] = str(args.plugin.resolve(strict=True))
    elif args.mode == "discovery":
        assert args.plugin.is_file()
    print(f"librime loading mode = {args.mode}", flush=True)

    def run(*command, **kwargs):
        return subprocess.run(command, cwd=root, env=env, text=True, encoding="utf-8",
                              check=True, **kwargs)

    shared = root / "shared"
    shared.mkdir()
    (shared / "default.yaml").write_text("config_version: '1.0'\nschema_list: []\n", encoding="utf8")
    user = root / "user"
    assets = user / "bizic-assets"
    stage = [sys.executable, HERE / "stage.py", user, "--complete"]
    if args.compiler:
        stage.extend(["--compiler", args.compiler])
    run(*stage)
    if args.index_test:
        run(args.index_test, assets.relative_to(root), stdin=subprocess.DEVNULL)
    # C probes start in root. Relative, ASCII profile names keep the
    # Windows C runtime from narrowing a non-ASCII temporary path.
    probe = [args.probe, shared.name, user.name]
    run(*probe, "--deploy")
    assert (user / "build/bizic_native.schema.yaml").is_file()
    run(sys.executable, RIME / "verify.py", *probe)

    ov = root / "ov"
    run(sys.executable, TOOLS / "ov_preview.py", ov)
    rows = [line.split("\t") for line in (ov / "ov.tsv").read_text(encoding="utf8").splitlines()]
    keys = sorted({row[0] for row in rows})
    composed = sorted({row[0] for row in rows if row[3] == "composed"})
    (ov / "composed").write_text("\n".join(composed) + "\n", encoding="utf8")
    queries = keys + [key + "-lie" for key in composed]
    with (ov / "native").open("wb") as stream:
        run(*probe, "--all", input="".join(f"bizic {key}\n" for key in queries), stdout=stream)
    run(sys.executable, RIME / "check_ov.py", ov, "--native")

    (user / "bizic_native.custom.yaml").write_text(
        'patch:\n  "bizic/learn": true\n  "bizic/phrases":\n    qwerty: "ngá gá"\n',
        encoding="utf8")
    run(*probe, "--deploy")
    if args.metadata:
        run(args.metadata, shared, user)
    else:
        result = run(*probe, input="bizic qwerty\n", capture_output=True)
        assert result.stdout.endswith("\t=ngá gá\n"), result

    def fallback(expected):
        result = run(*probe, input="bizic ngaf\n", capture_output=True)
        assert result.stdout.endswith("\t=ngaf\n"), result
        assert expected in result.stderr, result

    if args.compiler:
        image = assets / "bizic.idx"
        with image.open("ab") as stream:
            stream.write(b"x")
        fallback("invalid Bizic index")
        image.rename(root / image.name)
        fallback("cannot open Bizic index")
    else:
        (assets / "words.tsv").rename(root / "words.tsv")
        fallback("missing or empty words.tsv")
    print("Native fallback passed")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mode", choices=["explicit", "discovery", "merged"], required=True)
    for name in ("probe", "plugin", "compiler", "index-test", "metadata"):
        parser.add_argument("--" + name, type=Path, required=name == "probe")
    options = parser.parse_args()
    with TemporaryDirectory(prefix="bizic-词库 ") as directory:
        check(options, Path(directory))
