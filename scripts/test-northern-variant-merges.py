#!/usr/bin/env python3
"""Verify all reviewed variants against actual prepared dictionary entries."""
import argparse
import csv
import gzip
import json
from pathlib import Path
from importlib.util import module_from_spec, spec_from_file_location

ROOT = Path(__file__).resolve().parents[1]
spec = spec_from_file_location('apply_variant_merges', ROOT / 'scripts/apply-northern-variant-merges.py')
review = module_from_spec(spec)
spec.loader.exec_module(review)

def read(path):
    return json.loads(gzip.decompress(path.read_bytes()))

def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('site', type=Path, nargs='?', default=ROOT / 'build/data')
    args = cli.parse_args()
    prepared = args.site / 'prepared'
    data = read(prepared / 'core.json.gz')
    words = {w['id']: w for w in data['words']}
    aliases = data['wordAliases']
    table = ROOT / 'research/northern-variant-merges.tsv'
    groups = review.reviewed_groups(table)
    assert data['sourceMergeGroups'][review.KEY] == groups
    cache = {}
    def entry(id):
        if id not in cache:
            cache[id] = read(prepared / 'entries' / (id + '.json.gz'))
        return cache[id]
    for ids in groups:
        canonical, *absorbed = ids
        assert canonical in words, canonical
        assert all(id not in words and aliases.get(id) == canonical for id in absorbed), ids
        word = entry(canonical)
        assert word['dialect'] == '北部' and set(word['dialects']) == {'北部'}, ids
        assert all(a.get('dialect') != '南部' for a in word['attestations']), ids
        assert len(set(a['id'] for a in word['attestations'])) == len(word['attestations']), ids
    # Verify evidence at the attestation level, not merely that a pair of
    # canonical articles has similar forms/glosses.
    checks = 0
    with table.open(encoding='utf-8', newline='') as f:
        for r in csv.DictReader(f, delimiter='\t'):
            w = entry(r['canonical'])
            ats = {a['id']: a for a in w['attestations']}
            for n in (1, 2):
                a = ats[r[f'witness{n}']]
                assert a['source'] == r[f'source{n}'], r
                assert a['term'] == r[f'ipa_or_original{n}'], r
                assert a['zh'] == r[f'gloss{n}'], r
                assert any(v['text'] == r[f'ye{n}'] and a['id'] in v.get('attestationIds', []) for v in w['notations']['ye']), r
                checks += 1
    # A shared standardized spelling cannot override the actual Yangchao
    # vowel evidence. Keep these specifically reviewed pairs separate.
    excluded = ROOT / 'research/northern-variant-exclusions.tsv'
    with excluded.open(encoding='utf-8', newline='') as stream:
        for r in csv.DictReader(stream, delimiter='\t'):
            a, b = r['member1'], r['member2']
            assert a in words and b in words and a != b, r
            assert aliases.get(a, a) != aliases.get(b, b), r
            for n, ident in ((1, a), (2, b)):
                witness = next(w for w in entry(ident)['attestations'] if w['id'] == r[f'witness{n}'])
                assert witness['term'] == r[f'ipa_or_original{n}'], r
                assert witness['zh'] == r[f'gloss{n}'], r
    # Original reproduction. Both recorded tones survive, as does the cited
    # Baojing witness and the old direct URL.
    blood = entry('yubao-60757-v-2081')
    assert aliases['baojing-shilu-0330'] == blood['id']
    assert {'miex', 'miev'} <= {v['text'] for v in blood['notations']['ye']}
    assert {'yubao-60757', 'yubao-60823', '1oNGfCaarlgK3SAIf0Ga16fdluFNoawBZ'} <= set(blood['sourceIds'])
    # Independently reviewed homophones / different source-reading scopes.
    for a,b in [('yubao-60823-v-0282','yubao-60823-v-2501'),
                ('yubao-60823-v-0224','yubao-60823-v-2492'),
                ('w1759','w1760'),
                ('yubao-60757-v-0262','yubao-60757-v-0262--form-2')]:
        assert aliases.get(a,a) != aliases.get(b,b), (a,b)
    print(f'PASS: {len(groups)} groups, {sum(len(g)-1 for g in groups)} aliases, {checks} unchanged source witnesses')

if __name__ == '__main__':
    main()
