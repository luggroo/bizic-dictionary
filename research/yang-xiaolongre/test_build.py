import gzip
import json
import unittest
from pathlib import Path
from build import compile_rows, export, syllable


class XiaolongreTest(unittest.TestCase):
    def test_distinctions(self):
        for py, ipa in {
            'bar':'pa²¹', 'bbar':'ba²¹', 'nangx':'nã⁵⁵',
            'nyangx':'ȵã⁵⁵', 'nanx':'nan⁵⁵', 'sangx':'sã⁵⁵',
            'sanx':'san⁵⁵', 'sir':'sɿ²¹', 'siir':'si²¹',
            'hxuuex':'ɣɯe⁵⁵', 'guu_uf':'kɯu³⁵',
            'bu_uuf':'puɯ³⁵', 'ngx':'ŋ⁵⁵',
            'sang54':'sã⁵⁴','hang22':'xã²²',
            'suv':'su⁵³','sur':'su²¹','sux':'su⁵⁵','suf':'su³⁵',
            'erf':'ər³⁵','ongf':'uŋ³⁵',
        }.items():
            self.assertEqual(syllable(py), ipa)
        with self.assertRaises(ValueError):
            syllable('sang')

    def test_archive(self):
        rows, tokens = compile_rows()
        self.assertEqual(len(rows), 960)
        self.assertEqual(len(tokens), 670)
        self.assertEqual(len(set(map(syllable, tokens))), 670)
        self.assertEqual(sum(bool(r['erratum']) for r in rows), 7)
        self.assertEqual(sum('未判定' in r['notes'] for r in rows), 4)
        self.assertEqual(len({r['id'] for r in rows}), 960)
        self.assertTrue(all(r['status'] == 'withheld' for r in rows))
        salt = next(r for r in rows if r['gloss_zh']=='咸')
        self.assertEqual((salt['pinyin_original'], salt['pinyin_corrected']), ('hang22','hangr'))
        self.assertEqual((salt['ipa_from_original_pinyin'], salt['ipa_from_corrected_pinyin']), ('xã²²','xã²¹'))
        self.assertEqual(rows[-1]['gloss_zh'], '(他)的(书)')
        self.assertEqual(rows[-1]['pinyin_raw'], 'guex (他的)')
        for name, expected in export(rows).items():
            self.assertEqual((Path(__file__).parent/name).read_bytes(), expected)
        held = json.loads(gzip.decompress(export(rows)['withheld.json.gz']))
        self.assertEqual(len(held['words']), 960)
        self.assertTrue(all(x['publicationStatus']=='withheld' for x in held['words']))
        self.assertTrue(all(x['attestations'][0]['dictionarySource']['pinyin_raw']
                            for x in held['words']))


if __name__ == '__main__':
    unittest.main()
