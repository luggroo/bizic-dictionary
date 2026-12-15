"""Read-only normalization of a prepared reader into eleven *unpublished* streams."""
from collections import Counter
from contextlib import ExitStack
import gzip
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
KINDS = ('entries forms senses definitions examples annotations corrections '
         'sources provenance relations decisions').split()


def read(path):
    with gzip.open(path, 'rt', encoding='utf8') as stream:
        return json.load(stream)


def reviews():
    # Use the existing reviewed declarations without parsing JS as JSON.
    code = """
    const fs = require('node:fs'), vm = require('node:vm');
    const ctx = vm.createContext({});
    for (const name of ['editorial-notes', 'lexical-form-reviews'])
      vm.runInContext(fs.readFileSync('site/' + name + '.js', 'utf8'), ctx);
    process.stdout.write(vm.runInContext('JSON.stringify([EDITORIAL_NOTES, LEXICAL_FORM_REVIEWS])', ctx));
    """
    return json.loads(subprocess.check_output(['node', '-e', code], cwd=ROOT))


def emit_word(w, put, relations, examples):
    entry = w['id']
    put('entries', entry, categories=w.get('categories', []), dialects=w.get('dialects', []),
        hasExplicitSenses=bool(w.get('senses')))
    for att in w['attestations']:
        put('provenance', entry + '/' + att['id'], entryId=entry, attestationId=att['id'],
            sourceId=att.get('source'), witness=att)
    # A source may record pronunciation with Chinese characters only.
    # Never detect this from the script of a gloss, or from other witnesses.
    readings_by_system = w.get('notations', {})
    covered = {aid for r in readings_by_system.get('han-phonetic', [])
               if r.get('method') == 'source' for aid in r.get('attestationIds', [])}
    for att in w['attestations']:
        if att.get('scheme') != 'han-phonetic':
            continue
        text = att.get('term')
        if not isinstance(text, str) or not text.strip() or not att.get('source'):
            raise ValueError(f'Incomplete Han phonetic witness {att["id"]}')
        if att['id'] in covered:
            if not any(r.get('text') == text and r.get('method') == 'source'
                       and att['id'] in r.get('attestationIds', [])
                       for r in readings_by_system['han-phonetic']):
                raise ValueError(f'Conflicting transcription for {att["id"]}')
            continue
        reading = {'text': text, 'method': 'source', 'attestationIds': [att['id']]}
        for field in ('dialect', 'location', 'point', 'profile'):
            if field in att:
                reading[field] = att[field]
        put('forms', f"{entry}/han-phonetic/witness/{att['id']}", entryId=entry,
            notation='han-phonetic', reading=reading)
    for system, readings in readings_by_system.items():
        for i, reading in enumerate(readings):
            put('forms', f'{entry}/{system}/{i}', entryId=entry, notation=system, reading=reading)
    for i, sense in enumerate(w.get('senses', [])):
        key = f'{entry}/{i}'
        refs = sense.get('attestationIds', [])
        put('senses', key, entryId=entry, ordinal=i, attestationIds=refs,
            attributes={k: v for k, v in sense.items() if k not in ('zh', 'en', 'attestationIds')})
        for lang in ('zh', 'en'):
            if sense.get(lang):
                put('definitions', key + '/' + lang, senseId=key, language=lang,
                    text=sense[lang], attestationIds=refs)
    for i, ex in enumerate(w.get('examples', [])):
        # One ID can have several versions or multiple entry attachments.
        key = json.dumps(ex, sort_keys=True, ensure_ascii=False)
        examples.setdefault(key, []).append({'entryId': entry, 'ordinal': i})
    for kind in ('homophoneIds', 'lexicalRelatedIds'):
        for other in w.get(kind, []):
            pair = (entry, other)
            if kind == 'homophoneIds':
                pair = tuple(sorted(pair))
            relations.add((kind, *pair))
    if w.get('mergedWordIds'):
        put('decisions', 'merge/' + entry, kind='mergedWordIds', entryId=entry,
            members=w['mergedWordIds'], applied=True)


def export(prepared, put):
    catalogue = read(prepared / 'catalogue.json.gz')
    for group in ('sources', 'sourceVariants'):
        for src in catalogue[group]:
            put('sources', group + '/' + src['id'], sourceId=src['id'], record=src)
    chunks = {int(m[1]): p for p in prepared.glob('words-*.json.gz')
              if (m := re.fullmatch(r'words-(\d+)\.json\.gz', p.name))}
    examples, relations = {}, set()
    index = read(prepared / 'words-index.json.gz')
    expected = [w['id'] for w in index['words']]
    actual = []
    for i in range(len(chunks)):
        for word in read(chunks[i]):
            actual.append(word['id'])
            emit_word(word, put, relations, examples)
    if not expected or actual != expected:
        raise ValueError('Prepared word order or coverage mismatch')
    for old, target in index['wordAliases'].items():
        put('decisions', 'alias/' + old, kind='alias', legacyId=old, target=target, applied=True)
    for raw, links in examples.items():
        ex = json.loads(raw)
        variant = hashlib.sha256(raw.encode()).hexdigest()[:16]
        put('examples', ex['id'] + '/' + variant, exampleId=ex['id'], record=ex, links=links)
    for kind, left, right in sorted(relations):
        put('relations', f'{kind}/{left}/{right}', kind=kind, left=left, right=right)
    notes, decisions = reviews()
    for n in notes:
        put('annotations', n['id'], record=n)
    for d in decisions:
        put('decisions', 'form/' + str(d['number']), kind='formReview', record=d, applied=True)
    corrections = json.loads((ROOT / 'site/gloss-reviews.json').read_text(encoding='utf8'))
    for target, row in corrections['entries'].items():
        put('corrections', 'gloss/' + target, legacyTarget=target, record=row,
            reviewedAt=corrections['reviewedAt'])


def main():
    build = ROOT / 'build'
    counts = Counter()
    keys = set()
    if not (build / 'data/prepared/words-index.json.gz').is_file():
        raise SystemExit('Run make data before exporting the review snapshot')
    with tempfile.TemporaryDirectory(dir=build) as work, ExitStack() as files:
        streams = {name: files.enter_context((Path(work) / (name + '.jsonl')).open('w', encoding='utf8'))
                   for name in KINDS}

        def put(stream, key, **fields):
            if not key or (stream, key) in keys:
                raise ValueError(f'Duplicate or absent key {stream}/{key}')
            keys.add((stream, key))
            counts[stream] += 1
            print(json.dumps(dict(id=key, **fields), ensure_ascii=False, separators=(',', ':')),
                  file=streams[stream])

        export(build / 'data/prepared', put)
        files.close()
        # Content-addressed preview, never overwrite the maintenance data.
        manifest = {p.name: hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(Path(work).glob('*.jsonl'))}
        metadata = json.dumps(dict(counts=counts, sha256=manifest), indent=2, sort_keys=True) + '\n'
        (Path(work) / 'manifest.json').write_text(metadata, encoding='utf8')
        dest = build / ('shadow-' + hashlib.sha256(metadata.encode()).hexdigest()[:16])
        if not dest.exists():
            Path(work).rename(dest)
        elif ((dest / 'manifest.json').read_text(encoding='utf8') != metadata
              or any(hashlib.sha256((dest / n).read_bytes()).hexdigest() != h for n, h in manifest.items())):
            raise ValueError('Existing preview has been modified')
        print(dest, dict(counts))


if __name__ == '__main__':
    main()
