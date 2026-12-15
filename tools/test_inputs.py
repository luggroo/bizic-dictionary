"""Regression tests for fresh checkouts after resolving the immutable inputs."""
import json
import subprocess
import unittest

import pinned

ROOT = pinned.ROOT
ASSETS = json.loads((ROOT / 'scripts/inputs.lock.json').read_text(encoding='utf8'))


class InputTests(unittest.TestCase):
    def test_locked_outputs(self):
        pinned.materialize(ASSETS)
        for name in pinned.outputs(ASSETS):
            self.assertTrue(pinned.path(name).is_file(), name)

    def test_citation_integrity(self):
        line = json.dumps(dict(id='one', legacyPath='md', scope='grammar-only', fragment='example')).encode()
        ref = b'{{evidence:one}}'
        self.assertEqual(pinned.render('md', ref, line), b'example')
        with self.assertRaises(KeyError):
            pinned.render('md', ref, b'')
        with self.assertRaises(ValueError):
            pinned.render('other', ref, line)
        with self.assertRaises(ValueError):
            pinned.render('md', b'', line)

    def test_bad_paths_and_hashes(self):
        for name in ('../bad', '/tmp/bad', '.git/config', 'x/../bad', 'a:b'):
            with self.assertRaises(ValueError):
                pinned.path(name)
        with self.assertRaises(ValueError):
            pinned.verify(b'changed', '0' * 64, 'fixture')

    def test_no_experiments(self):
        tracked = subprocess.check_output(['git', 'ls-files', '-z'], cwd=ROOT).decode().split(chr(0))
        forbidden = ('docs/translation-examples/', 'docs/translation-runs/', 'docs/translate-tujia-skill-evaluation.',
                     'site/translation-pdfs/', 'site/translation-runs/')
        self.assertFalse([name for name in tracked if name.startswith(forbidden)])

    def test_proto_exclusions(self):
        import re
        rows = json.loads(pinned.path('docs/comparison-crossword-audit.json').read_text())['excludedRows']
        script = pinned.path('site/comparison-merge.js').read_text()
        excluded = json.loads(re.search(r'excludedCrossWordRows=new Set\((\[.*?\])\)', script)[1])
        self.assertEqual(sorted(excluded), sorted(row['id'] for row in rows))


if __name__ == '__main__':
    unittest.main()
