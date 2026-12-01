#!/usr/bin/env python3
"""Update the offline reader's spellings from the paired prepared website."""
import argparse
import gzip
import hashlib
import json
import os
import re
import tempfile
from pathlib import Path
from zipfile import ZipFile

from prepare_learning_assets import read_snapshot, sha256

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / 'learning-content/learning.zip'
PIN = ROOT / 'learning-content/learning.sha256'


def replace_once(data, old, new):
    text = data.decode('utf-8')
    if text.count(old) == 1:
        return text.replace(old, new).encode()
    if text.count(new) == 1:
        return data
    raise ValueError('Offline frontend differs from the expected spelling conversion')


def update_frontend(files):
    substitutions = {
        'notation-ui.js': [(
            ".map(value=>normalizeYInitialSyllable(value,core))",
            ".map(value=>normalizeYInitialSyllable(value,core).replace(/^([zcsr])ie$/,'$1e'))")],
        'grammar-notation.js': [(
            'const base=normalizeInitialGlides(GRAMMAR_ONSETS[onset]+rime,core),t=',
            "const base=normalizeInitialGlides(GRAMMAR_ONSETS[onset]+rime,core).replace(/^([zcsr])ie$/,'$1e'),t=")],
        'yubao.js': [(
            'pinyinPalatalCore(northernInitialCore(onsets[onset]+vowel,m[1]));',
            "pinyinPalatalCore(northernInitialCore(onsets[onset]+vowel,m[1])).replace(/^([zcsr])ie$/,'$1e');"), (
            'core=pinyinPalatalCore(core);const separator=',
            "core=pinyinPalatalCore(core).replace(/^([zcsr])ie$/,'$1e');const separator=")],
        'spelling-boundaries.js': [(
            '"wordIds":["stedt-rn-218406"],"key":"riesusu","parts":["riesu","su"]',
            '"wordIds":["stedt-rn-218406"],"key":"resusu","parts":["resu","su"]')],
    }
    for name, replacements in substitutions.items():
        for old, new in replacements:
            files[name] = replace_once(files[name], old, new)
    text = files['lexical-reviews.js'].decode('utf-8')
    for ident, key, part, second in [('w942','hxeciebo','hxecie','bo'),
                                      ('w2012','siebo','sie','bo'),
                                      ('stedt-rn-218406','riesusu','riesu','su')]:
        for mode in ('accent', 'ye'):
            obsolete = (f'{{"wordIds":["{ident}"],"key":"{key}","parts":["{part}","{second}"],'
                        f'"separator":" ","separators":[" "],"mode":"{mode}","kind":"phrase"}},')
            if text.count(obsolete) > 1:
                raise ValueError('Duplicate obsolete boundary rule')
            text = text.replace(obsolete, '')
    files['lexical-reviews.js'] = text.encode('utf-8')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('site', type=Path, help='Website with prepared/core.json.gz already built')
    parser.add_argument('revision', help='Website commit providing the synchronized spellings')
    args = parser.parse_args()
    if not re.fullmatch(r'[0-9a-f]{40}', args.revision):
        parser.error('revision must be a full website commit SHA')
    files = read_snapshot(ARCHIVE, PIN)
    manifest = json.loads(files['offline-manifest.json'])
    old = json.loads(gzip.decompress(files['prepared/word-search.json.gz']))
    new = json.loads(gzip.decompress((args.site / 'prepared/core.json.gz').read_bytes()))
    words = {word['id']: word for word in new['words']}
    if len(words) != len(old['words']) or {w['id'] for w in old['words']} != words.keys():
        raise ValueError('Website vocabulary changed; export a fresh complete offline snapshot')
    metadata = ('term','zh','en','pos','dialect','dialects','_ipa','_loan','_semantic')
    changed = 0
    for word in old['words']:
        latest = words[word['id']]
        if any(word.get(key) != latest.get(key) for key in metadata):
            raise ValueError('Website entry changed; export a fresh complete offline snapshot: ' + word['id'])
        if word['_display'] != latest['_display'] or word['_search']['forms'] != latest['_search']['forms']:
            word['_display'] = latest['_display']
            word['_search']['forms'] = latest['_search']['forms']
            changed += 1
    files['prepared/word-search.json.gz'] = gzip.compress(
        json.dumps(old, ensure_ascii=False, separators=(',', ':')).encode(), mtime=0)
    update_frontend(files)
    for record in manifest['files']:
        content = files[record['path']]
        record['size'], record['sha256'] = len(content), sha256(content)
    manifest['syncOverlayRevision'] = args.revision
    manifest['contentVersion'] = hashlib.sha256(json.dumps(manifest['files'], sort_keys=True).encode()).hexdigest()[:16]
    files['offline-manifest.json'] = json.dumps(manifest, ensure_ascii=False, separators=(',', ':')).encode()
    with tempfile.NamedTemporaryFile(dir=ARCHIVE.parent, delete=False) as tmp:
        name = tmp.name
    try:
        with ZipFile(ARCHIVE) as before, ZipFile(name, 'w') as after:
            for info in before.infolist():
                after.writestr(info, files[info.filename])
        os.replace(name, ARCHIVE)
    finally:
        if os.path.exists(name): os.unlink(name)
    PIN.write_text(sha256(ARCHIVE.read_bytes()) + '\n')
    read_snapshot(ARCHIVE, PIN)
    print(f'Synchronized {changed} offline dictionary spellings from {args.revision}')


if __name__ == '__main__':
    main()
