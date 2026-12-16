#!/usr/bin/env python3
"""Build the held-back Xiaolongre lexical source; never write to site/."""
import csv
import gzip
import io
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent
SOURCE_ID = 'yang2011-xl'
SCHEME = '叶式拼音（小龙热专用，后加）'
SOURCE = {
    'id': SOURCE_ID,
    'title': '湖南西部四种濒危语言调查',
    'author': '杨再彪',
    'year': 2011,
    'dialect': '北部',
    'location': '小龙热',
    'collection': '小龙热960词表',
    'provenance': '据所提供的拼音词表截图转录。拼音为后加方案；IPA 为按该方案逆转的标准化音标，尚未逐条与原书音标对勘。',
    'publicationStatus': 'withheld',
}
ONSETS = dict(zip(
    'b p bb m w d t dd n l z c zz s r j q jj ny x y g k gg ng h hx'.split(),
    'p pʰ b m w t tʰ d n l ts tsʰ dz s z tɕ tɕʰ dʑ ȵ ɕ j k kʰ g ŋ x ɣ'.split()
))
ONSETS[''] = ''
RIMES = dict(zip(
    'a o e i u uu ee ai ei ui ao ou iu iou ia ie io iee iao ua ue uo uue ang eng iang uang an en in un ian uan ong er ier uer or ii uei u_uu uu_u'.split(),
    'a o e i u ɯ ə ai ei ui au əu iu iəu ia ie io iə iau ua ue uo ɯe ã ẽ iã uã an en in un ian uan uŋ ər iər uər or i uei uɯ ɯu'.split()
))
TONES = {'x':'55','f':'35','r':'21','v':'53','54':'54','22':'22'}
SUPER = str.maketrans('0123456789','⁰¹²³⁴⁵⁶⁷⁸⁹')
TOKEN = re.compile(r'[a-z_]+(?:54|22)?')
DENTALS = {'z', 'c', 'zz', 's', 'r'}
SYLLABLE = re.compile(r'([a-z_]+)([xfrv]|54|22)$')
ANNOT = re.compile(r'\[([^\]]*)\]')
# Optional material in brackets remains optional, and / stays as printed.
def syllable(s):
    if s == 'ngx':
        return 'ŋ⁵⁵'
    m = SYLLABLE.fullmatch(s)
    if not m:
        raise ValueError(f'No explicit tone: {s}')
    body, tone = m.groups()
    matches = [(o, body[len(o):]) for o in ONSETS if body.startswith(o) and body[len(o):] in RIMES]
    if len(matches) != 1:
        raise ValueError(f'Expected one onset/rime parse: {s}, {matches}')
    o, r = matches[0]
    if r == 'ii' and o not in DENTALS:
        raise ValueError(f'Unexpected ii outside dental onset: {s}')
    ipa_rime = 'ɿ' if r == 'i' and o in DENTALS else RIMES[r]
    return ONSETS[o] + ipa_rime + TONES[tone].translate(SUPER)

def reading(s):
    # Chinese note in the last row is not a phonetic string.
    core = ANNOT.sub('', s).replace('(他的)', '').strip()
    rest = TOKEN.sub('', core)
    if re.search(r'[^\s()/…]', rest):
        raise ValueError(f'Unexpected non-phonetic characters: {s} ({rest})')
    if not core:
        raise ValueError('Empty reading')
    return core, TOKEN.sub(lambda m: syllable(m[0]), core)

def compile_rows():
    source_lines = (ROOT / 'pinyin-inline.txt').read_text(encoding='utf-8').splitlines()
    assert len(source_lines) == 34
    rows = []
    tokens = set()
    groups = []
    for ch, (label, line) in enumerate(zip(source_lines[::2], source_lines[1::2]), 1):
        assert label.startswith('#')
        groups.append(len(line.split('|')))
        for item_no, item in enumerate(line.split('|'), 1):
            zh, raw = item.split(',', 1)
            assert zh and raw
            edit = raw.split('→')
            assert len(edit) <= 2
            before, before_ipa = reading(edit[0])
            after, after_ipa = reading(edit[-1])
            tokens.update(TOKEN.findall(before))
            tokens.update(TOKEN.findall(after))
            flags = ANNOT.findall(raw)
            if any(x.endswith(('54','22')) for x in TOKEN.findall(before)):
                flags.append('原词表非常规调值')
            if '(他的)' in raw:
                flags.append('原词表括注：(他的)')
            row_number = len(rows) + 1
            rows.append({
                'id': f'{SOURCE_ID}-{row_number:04d}', 'source_id': SOURCE_ID,
                'dialect': '北部', 'location': '小龙热', 'category': label[1:],
                'category_row': item_no, 'source_row': row_number,
                'gloss_zh': zh, 'pinyin_raw': raw, 'pinyin_original': before,
                'pinyin_corrected': after, 'ipa_from_original_pinyin': before_ipa,
                'ipa_from_corrected_pinyin': after_ipa, 'erratum': 'yes' if len(edit)==2 else '',
                'notes': '；'.join(flags), 'status': 'withheld',
                'ipa_verification': 'back-converted; original IPA not independently verified',
            })
    assert groups == [36,30,43,24,33,20,20,11,60,14,26,96,85,33,111,297,21], groups
    assert len(rows) == 960
    assert len(tokens) == 670, len(tokens)
    assert len({syllable(t) for t in tokens}) == len(tokens), 'IPA collision in pinyin syllable mapping'
    return rows, tokens

def export(rows):
    tab = io.StringIO(newline='')
    writer = csv.DictWriter(tab, fieldnames=list(rows[0]), delimiter='\t', lineterminator='\n')
    writer.writeheader()
    writer.writerows(rows)
    source_tsv = tab.getvalue().encode('utf-8')
    # Held-back archive: original and corrected readings remain distinguishable.
    words = []
    for r in rows:
        a = {
            'id': r['id'], 'source': SOURCE_ID, 'dialect': '北部', 'location': '小龙热',
            'collection': SOURCE['collection'], 'term': r['pinyin_original'],
            'scheme': SCHEME, 'zh': r['gloss_zh'], 'originalZh': r['gloss_zh'], 'en': '', 'pos': '',
            'notationProfile': SOURCE_ID, 'category': r['category'],
            'locator': f"{r['category']}，词表第 {r['source_row']} 项",
            'dictionarySource': r,
        }
        if r['erratum']:
            a['correctedTerm'] = r['pinyin_corrected']
        # Standard dictionary notation slots with an explicit source-specific profile.
        # Never present derived IPA as an independently transcribed original.
        ye = {
            'text': r['pinyin_corrected'],
            'method': 'editorial-correction' if r['erratum'] else 'source',
            'profile': SOURCE_ID, 'attestationIds': [r['id']],
            'originalTexts': [r['pinyin_original']],
            'ipaForms': [r['ipa_from_corrected_pinyin']],
        }
        ipa = {
            'text': r['ipa_from_corrected_pinyin'], 'method': 'derived',
            'profile': SOURCE_ID, 'attestationIds': [r['id']],
            'derivation': 'pinyin-back-converted', 'ipaVerified': False,
        }
        words.append({
            **a, 'sourceIds': [SOURCE_ID], 'dialects': ['北部'], 'collections': [SOURCE['collection']],
            'schemes': [SCHEME], 'positions': [], 'categories': [r['category']],
            'forms': list(dict.fromkeys([r['pinyin_original'], r['pinyin_corrected'],
                                         r['ipa_from_original_pinyin'], r['ipa_from_corrected_pinyin']])),
            'zhVariants': [r['gloss_zh']], 'glosses': [],
            'attestations': [a], 'term': r['pinyin_corrected'],
            'notations': {'ye': [ye], 'ipa': [ipa], 'brassett': [], 'accent': []},
            'publicationStatus': 'withheld',
        })
    held = json.dumps({'source': SOURCE, 'words': words, 'corpus': []},
                      ensure_ascii=False, separators=(',', ':')).encode('utf-8')
    return {'source.tsv': source_tsv, 'withheld.json.gz': gzip.compress(held, mtime=0)}

def main():
    rows, tokens = compile_rows()
    outputs = export(rows)
    for name, data in outputs.items():
        file = ROOT / name
        if '--check' in sys.argv:
            assert file.read_bytes() == data, f'Stale generated archive: {file}'
        else:
            file.write_bytes(data)
    print(f'{len(rows)} rows, {len(tokens)} distinct syllables (original and corrected), '
          f'{sum(bool(r["erratum"]) for r in rows)} errata, '
          f'{sum("未判定" in r["notes"] for r in rows)} unresolved source notes; all withheld.')

if __name__ == '__main__':
    main()
