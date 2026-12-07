"""Export only language data from the verified Android reader and keyboard inputs."""
import argparse
import re
from prepare_keyboard_assets import asset_files
from prepare_learning_assets import BRANDING, android_ime_index, read_android_snapshot
import subprocess
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

GRAMMAR = {
    'grammar-reviewed-data.js': 'GRAMMAR_YE_FORMS REVIEWED_GRAMMAR GRAMMAR_ANCHORS GRAMMAR_LEGACY_CHAPTERS',
    'grammar-data.js': 'GRAMMAR_PARTS GRAMMAR_ROWS GRAMMAR_REVIEWED GRAMMAR',
    'grammar-xiaren-data.js': 'window.GRAMMAR_XIAREN',
    'grammar-reviewed-i18n.js': 'UI_TRANSLATIONS',
}


def export(files, output, version):
    with ZipFile(output, 'w', ZIP_DEFLATED) as target:
        target.writestr('version', str(version))
        for name, data in sorted(files.items()):
            grammar = GRAMMAR.get(name.removeprefix('learning/'))
            if grammar and name.startswith('learning/'):
                data = subprocess.run(['node', Path(__file__).with_name('grammar-update.cjs'), *grammar.split()],
                                      input=data, capture_output=True, check=True).stdout
                target.writestr(name + '.json', data)
            elif re.fullmatch(r'[a-zA-Z0-9_-]+\.tsv|(?:candidate-previews|ime-dictionary)/[a-z0-9-]+\.(?:tsv|json)'
                              r'|learning/(?:[a-zA-Z0-9_-]+/)*[a-zA-Z0-9_.-]+\.json(?:\.gz)?', name):
                target.writestr(name, data)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('reader', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('version', type=int)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    reader = read_android_snapshot(args.reader / 'learning.zip', args.reader / 'learning.sha256', BRANDING)
    required = set(GRAMMAR) | {'prepared/home.json.gz', 'prepared/word-search.json.gz',
                               'prepared/corpus.json.gz', 'prepared/corpus-index.json.gz'}
    if missing := required.difference(reader):
        raise ValueError(f'Reader is missing language data: {sorted(missing)}')
    for typing in (True, False):
        keyboard, _ = asset_files(typing)
        flavor = 'typing' if typing else 'handwriting'
        export(keyboard, args.output / f'data-v1-keyboard-{flavor}.zip', args.version)
        academy = {f'learning/{name}': data for name, data in reader.items()}
        academy.update(android_ime_index(reader, keyboard))
        export({**keyboard, **academy}, args.output / f'data-v1-academy-{flavor}.zip', args.version)
