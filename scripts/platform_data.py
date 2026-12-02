"""Prepare the reviewed Pages data in an independent output tree."""
import gzip
from pathlib import Path
import shutil
import subprocess
import sys

REPO = Path(__file__).resolve().parents[1]
SITE = REPO / 'site'
SCRIPTS = REPO / 'scripts'


def run(*args):
    subprocess.run(args, cwd=REPO, check=True)


def stage_sources(root):
    # A working checkout can also contain the generated multi-thousand-page SEO tree.
    # Start from tracked Pages inputs, not from the contents of a previous build.
    names = subprocess.check_output(['git', 'ls-files', '-z', 'site'], cwd=REPO).decode().split('\0')
    for name in filter(None, names):
        source = REPO / name
        destination = root / source.relative_to(SITE)
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(source, destination)

def prepare_data(root, font_archive=None, offline=False):
    for archive in root.rglob('*.gz'):
        if offline and archive.name not in ('data.json.gz', 'dictionary.json.gz'):
            continue
        archive.with_suffix('').write_bytes(gzip.decompress(archive.read_bytes()))
    font_args = ['--archive', str(font_archive.resolve())] if font_archive else []
    run(sys.executable, SCRIPTS / 'prepare-webfonts.py', root, *font_args)
    run(sys.executable, SCRIPTS / 'apply-gloss-reviews.py', root)
    for script in ('refresh-brassett-ipa', 'normalize-ipa-data', 'prepare-search-data'):
        flags = ['--offline-reader'] if offline and script == 'prepare-search-data' else []
        run('node', SCRIPTS / (script + '.cjs'), root, *flags)
