"""Generate the ranked Northern table, including candidate decisions shipped in 0.4.6."""
import argparse
import csv
import json
from pathlib import Path
import shutil
import tempfile

from import_northern_words import ASSETS, ROOT, build


def generate(site, output):
    reviews = json.loads((ROOT / 'tools/data/northern-candidate-reviews.json').read_text())
    with tempfile.TemporaryDirectory() as temp:
        stage = Path(temp)
        shutil.copyfile(ASSETS / 'words.tsv', stage / 'words.tsv')
        build(site, stage)
        with (stage / 'words.tsv').open() as stream:
            columns = next(csv.reader(stream, delimiter='\t'))
        with (stage / 'northern-words.tsv').open() as stream:
            rows = list(csv.DictReader(stream, fieldnames=columns, delimiter='\t', quoting=csv.QUOTE_NONE))

    # Preserve the published priority of the survey, Han–Tujia and Baojing blocks.
    def source_priority(row):
        ident = row['id']
        if ident.startswith('baojing-shilu-'):
            return 2
        return int(ident.startswith('han-tujia-'))

    rows.sort(key=source_priority)
    by_id = {row['id']: row for row in rows}
    if len(by_id) != len(rows):
        raise ValueError('Duplicate generated candidate ID')
    for ident, fields in reviews['changes'].items():
        for key, (source, reviewed) in fields.items():
            if by_id[ident][key] not in (source, reviewed):
                raise ValueError(f'Review {ident} {key} against the changed dictionary')
            by_id[ident][key] = reviewed
    for ident, expected in reviews['exclude'].items():
        if by_id.pop(ident, None) != expected:
            raise ValueError(f'Review changed excluded candidate {ident}')
    after = {}
    for ident, addition in reviews['insert'].items():
        anchor = addition['after']
        if ident in by_id or anchor in after or addition['row']['id'] != ident:
            raise ValueError(f'Conflicting retained candidate {ident}')
        after[anchor] = addition['row']
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile('w', dir=output.parent, delete=False, newline='') as stream:
        stage = Path(stream.name)
        try:
            writer = csv.DictWriter(stream, columns, delimiter='\t', lineterminator='\n', quoting=csv.QUOTE_NONE)
            for row in by_id.values():
                writer.writerow(row)
                while row['id'] in after:
                    row = after.pop(row['id'])
                    writer.writerow(row)
            if after:
                raise ValueError(f'Missing insertion anchors: {list(after)}')
        except BaseException:
            stage.unlink()
            raise
    stage.replace(output)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('site', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    generate(args.site, args.output)
