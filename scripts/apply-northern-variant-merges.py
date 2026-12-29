#!/usr/bin/env python3
"""Compile source-evidenced reviewed Northern variant groups into the dictionary.

The TSV is the editorial source; the dictionary archive's sourceMergeGroups are
the existing reader/keyboard contract. No source word or attestation is changed.
Run --check to verify the generated data without rewriting it.
"""
import argparse
import csv
import gzip
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
KEY = 'reviewed-northern-variants-2026-12-29'

def reviewed_groups(path):
    groups = {}
    owner = {}
    with path.open(encoding='utf-8', newline='') as stream:
        for row in csv.DictReader(stream, delimiter='\t'):
            canonical = row['canonical']
            ids = [row['member1'], row['member2']]
            if ids[0] == ids[1] or not all(row[field] for field in (
                'canonical', 'member1', 'member2', 'reason', 'witness1',
                'witness2', 'source1', 'source2', 'gloss1', 'gloss2',
                'ipa_or_original1', 'ipa_or_original2', 'ye1', 'ye2'
            )):
                raise ValueError(f'Incomplete reviewed evidence: {row}')
            group = groups.setdefault(canonical, [canonical])
            for ident in ids:
                if owner.setdefault(ident, canonical) != canonical:
                    raise ValueError(f'Conflicting reviewed groups: {ident}')
                if ident not in group:
                    group.append(ident)
    for canonical, group in groups.items():
        if owner.get(canonical) != canonical or len(group) < 2:
            raise ValueError(f'Missing reviewed canonical witness: {canonical}')
    return list(groups.values())

def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--check', action='store_true')
    args = cli.parse_args()
    groups = reviewed_groups(ROOT / 'research/northern-variant-merges.tsv')
    archive = ROOT / 'site/dictionary.json.gz'
    data = json.loads(gzip.decompress(archive.read_bytes()))
    existing = data.setdefault('sourceMergeGroups', {})
    if args.check:
        if existing.get(KEY) != groups:
            raise SystemExit('Reviewed Northern merge groups need regeneration.')
    elif existing.get(KEY) != groups:
        existing[KEY] = groups
        archive.write_bytes(gzip.compress(json.dumps(data, ensure_ascii=False, separators=(',', ':')).encode(), compresslevel=9, mtime=0))
    print(f'{len(groups)} groups, {sum(len(g)-1 for g in groups)} absorbed entries')

if __name__ == '__main__':
    main()
