"""Connect a *disposable* upstream source tree without modifying tracked files."""

from pathlib import Path
import sys

upstream = Path(sys.argv[1]).resolve()
if not (upstream / "plugins/plugins_module.cc").is_file():
    raise SystemExit("Expected a librime source tree")
target = upstream / "plugins/bizic"
target.mkdir()
source = Path(__file__).resolve().with_name("CMakeLists.txt")
(target / "CMakeLists.txt").write_text(f'include([[{source.as_posix()}]])\n', encoding="utf8")
