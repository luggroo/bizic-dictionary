"""Assemble and exercise a relocatable CI test kit, without any user profile."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import shutil
import subprocess
import sys

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
UPSTREAM = "1c0a468e7fff2b2763400abe1e892ed66d08b00e"


def filenames(mode):
    paths = {
        "rime.dll": "bin/Release",
        "bizic-probe.exe": "bin/Release",
        "bizic-compile.exe": "plugins/bizic/Release",
        "bizic-index-test.exe": "plugins/bizic/Release",
    }
    if mode == "dll":
        paths["rime-bizic.dll"] = "bin/rime-plugins/Release"
    return paths


def digest(path):
    return sha256(path.read_bytes()).hexdigest()


def assemble(folder, mode):
    # No installer, dictionaries, user's learning state or Weasel components.
    folder.mkdir()
    licenses = folder / "licenses"
    licenses.mkdir()
    build, upstream = ROOT / "build-rime", ROOT / "upstream"
    revision = subprocess.check_output(["git", "-C", upstream, "rev-parse", "HEAD"], text=True).strip()
    if revision != UPSTREAM:
        raise ValueError("Unexpected librime source")
    for name, source in filenames(mode).items():
        shutil.copyfile(build / source / name, folder / name)
    deps = upstream / "deps"
    notices = {
        "Bizic": ROOT / "LICENSE",
        "librime": upstream / "LICENSE",
        "Boost": ROOT / "boost_1_92_0/LICENSE_1_0.txt",
        "marisa-trie": deps / "marisa-trie/COPYING.md",
        "fmt": deps / "spdlog/include/spdlog/fmt/bundled/fmt.license.rst",
        **{name: deps / name / "LICENSE" for name in ("leveldb", "opencc", "yaml-cpp", "spdlog")},
    }
    for name, source in notices.items():
        shutil.copyfile(source, licenses / (name + ".txt"))
    meta = {
        "librime": revision,
        "source": subprocess.check_output(["git", "-C", ROOT, "rev-parse", "HEAD"], text=True).strip(),
        "mode": mode,
        "sha256": {name: digest(folder / name) for name in filenames(mode)},
    }
    (folder / "kit.json").write_text(json.dumps(meta, indent=2) + "\n", encoding="utf8")
    shutil.copyfile(HERE / "README.md", folder / "README.md")


def replay(folder):
    meta = json.loads((folder / "kit.json").read_text(encoding="utf8"))
    mode = meta["mode"]
    if mode not in ("dll", "merged") or meta["librime"] != UPSTREAM:
        raise ValueError("Unexpected build configuration")
    expected = set(filenames(mode))
    files = {p.name for p in folder.iterdir() if p.suffix.lower() in (".exe", ".dll")}
    if files != expected or {name: digest(folder / name) for name in expected} != meta["sha256"]:
        raise ValueError("Mixed or damaged test kit")
    load = (["--mode", "explicit", "--plugin", folder / "rime-bizic.dll"]
            if mode == "dll" else ["--mode", "merged"])
    subprocess.run([sys.executable, "-B", "-X", "utf8", HERE.parent / "native/check.py",
                    "--probe", folder / "bizic-probe.exe", "--compiler", folder / "bizic-compile.exe",
                    "--index-test", folder / "bizic-index-test.exe", *load], check=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("folder", type=Path)
    parser.add_argument("--assemble", choices=("dll", "merged"), help="CI only, after the MSVC build")
    opts = parser.parse_args()
    if sys.platform != "win32":
        parser.error("Windows runner required")
    directory = opts.folder.resolve()
    if opts.assemble:
        assemble(directory, opts.assemble)
    replay(directory)
