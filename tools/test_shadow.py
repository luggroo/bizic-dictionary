"""Synthetic structural fixtures, not linguistic evidence."""
import unittest
from shadow import emit_word


def project(attestations, **fields):
    rows = []

    def put(stream, key, **data):
        rows.append((stream, key, data))

    emit_word(dict(id='fixture', attestations=attestations, **fields), put, set(), {})
    return rows


class HanTranscriptionTests(unittest.TestCase):
    def setUp(self):
        self.att = dict(id='r1', source='s1', scheme='han-phonetic', term='甲・乙〔又作丙〕')

    def test_only_han_no_ipa_tone_pinyin_or_gloss(self):
        rows = project([self.att])
        self.assertEqual([r[0] for r in rows], ['entries', 'provenance', 'forms'])
        self.assertEqual(rows[2][2], dict(entryId='fixture', notation='han-phonetic',
                         reading=dict(text=self.att['term'], method='source', attestationIds=['r1'])))

    def test_recorded_gloss_is_not_a_reading(self):
        rows = project([dict(id='r2', source='s2', zh='甲乙')])
        self.assertFalse(any(stream == 'forms' for stream, *_ in rows))

    def test_do_not_borrow_ipa_or_location(self):
        other = dict(id='r2', source='s2', location='test-place', scheme='ipa', term='a')
        rows = project([self.att, other], notations={'ipa': [
            dict(text='a', method='source', attestationIds=['r2'])]})
        forms = [r for kind, _, r in rows if kind == 'forms']
        self.assertEqual(len(forms), 2)
        self.assertEqual(forms[0]['reading']['attestationIds'], ['r1'])
        self.assertNotIn('location', forms[0]['reading'])
        self.assertEqual(forms[1]['reading']['attestationIds'], ['r2'])

    def test_existing_reading_is_not_duplicated_or_silently_changed(self):
        row = dict(method='source', text=self.att['term'], attestationIds=['r1'])
        forms = {'han-phonetic': [row]}
        self.assertEqual(sum(r[0] == 'forms' for r in project([self.att], notations=forms)), 1)
        with self.assertRaises(ValueError):
            project([dict(self.att, term='甲乙')], notations=forms)
        with self.assertRaises(ValueError):
            project([dict(self.att, term='  ')])


if __name__ == '__main__':
    unittest.main()
