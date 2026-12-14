"""Build an isolated index and replay the same menus on Windows, Linux or macOS."""
import hashlib
import json
import os
from pathlib import Path
import platform
import subprocess
import sys
import tempfile

from portable.check import prefixes

HERE = Path(__file__).resolve().parent
KEYBOARD = HERE.parents[1]


def test(work):
    def run(*args, **kwargs):
        return subprocess.run(args, cwd=work, check=True, **kwargs)

    run("cmake", "-S", HERE, "-B", "build", "-DCMAKE_BUILD_TYPE=Release")
    run("cmake", "--build", "build", "--config", "Release", "--parallel", "2")
    binary = work / "build/bin/Release"
    ext = ".exe" if os.name == "nt" else ""
    assets = Path("user/bizic-assets")
    run(sys.executable, "-B", "-X", "utf8", KEYBOARD / "rime/native/stage.py", "user", "--complete")
    run(binary / ("compile-index" + ext), assets, "bizic.idx")
    result = run(binary / ("index-test" + ext), ".", input=prefixes(work / assets), stdout=subprocess.PIPE)
    menus = result.stdout.replace(b"\r\n", b"\n")
    expected = json.loads((HERE / "portable/summary.json").read_text())
    if len(menus.splitlines()) != expected["menus"] or hashlib.sha256(menus).hexdigest() != expected["original"]["menu_sha256"]:
        raise RuntimeError("prefix replay differs from the original Lexicon")
    digest = hashlib.sha256((work / "bizic.idx").read_bytes()).hexdigest()
    print(platform.system(), platform.machine(), len(menus.splitlines()), "menus OK. Index SHA256", digest)
    if os.environ.get("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf8") as output:
            print(f"{platform.system()}={digest}", file=output)


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as directory:
        test(Path(directory))
