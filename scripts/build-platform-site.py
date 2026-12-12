"""Prepare data or publishable web assets using the shared production pipeline."""
import argparse
import hashlib
from pathlib import Path
import re
import tempfile
import shutil

from platform_data import REPO, SITE, SCRIPTS, prepare_data, run, stage_sources


def web_reader(root):
    """Add presentation assets only to Pages, after preparing the shared data."""
    for page in (root / 'index.html', root / 'entry/index.html',
                 root / 'keyboard/index.html', *root.glob('translation*.html'),
                 *(root / 'translation-runs').glob('*.html')):
        html = page.read_text()
        # The main shell and shared entry both have a site-root base URL.
        prefix = '../' if page.parent.name in ('keyboard', 'translation-runs') else ''
        if 'desktop/theme.css' in html:
            continue
        style = f'<link rel="stylesheet" media="screen" href="{prefix}desktop/theme.css">'
        if page in (root / 'index.html', root / 'translation.html', root / 'translation-en.html'):
            style += '<script defer src="desktop/navigation.js"></script>'
        if page in (root / 'index.html', root / 'entry/index.html'):
            style += '<script defer src="desktop/reader.js"></script>'
        page.write_text(html.replace('</head>', style + '</head>', 1))


def finish(root):
    web_reader(root)
    # Fetch streams report decoded bytes, even when Pages sends gzip.
    keyboard = root / 'keyboard'
    engine = keyboard / 'engine-data.js'
    frame = keyboard / 'index.html'
    frame.write_text(re.sub(r'data-bytes="[0-9]+"', f'data-bytes="{engine.stat().st_size}"', frame.read_text()))
    page = root / 'index.html'
    def version(match):
        name = match.group(2)
        digest = hashlib.sha256((root / name).read_bytes()).hexdigest()[:16]
        return match.group(1) + name + '?v=' + digest + '"'
    for page in (page, root / 'entry/index.html'):
        page.write_text(re.sub(r'(src="|href=")([^"?]+\.(?:js|css))(?:\?[^" ]*)?"', version, page.read_text()))
    for name in ('build-localized-home', 'build-tab-pages', 'build-sitemaps'):
        run('node', SCRIPTS / (name + '.cjs'), root)


if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    mode = cli.add_mutually_exclusive_group()
    mode.add_argument('--data-only', action='store_true')
    mode.add_argument('--finish-in-place', action='store_true', help='Finish a prepared Pages checkout')
    cli.add_argument('--in-place', action='store_true', help='Prepare the disposable Pages checkout')
    cli.add_argument('--font-archive', type=Path)
    args = cli.parse_args()
    if args.finish_in_place:
        finish(SITE)
    elif args.in_place:
        prepare_data(SITE, args.font_archive)
        if not args.data_only:
            finish(SITE)
    else:
        build = REPO / 'build'
        build.mkdir(exist_ok=True)
        with tempfile.TemporaryDirectory(dir=build) as tmp:
            stage = Path(tmp) / 'site'
            stage_sources(stage)
            prepare_data(stage, args.font_archive)
            if not args.data_only:
                finish(stage)
            dest = build / ('data' if args.data_only else 'web')
            if dest.exists():
                shutil.rmtree(dest)
            stage.rename(dest)
