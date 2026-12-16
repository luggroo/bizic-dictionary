"""Exercise the PR rules using only Git, the Python standard library and temporary files."""
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import check


def result(files, body=""):
    config = {"groups": [
        {"id": "reader", "paths": ["app/*"], "docs": ["reader.md"]},
        {"id": "update", "paths": ["app/data/*"], "docs": ["update.md"]},
    ]}
    return {r["id"]: s for r, _, _, s in check.assess(set(files), config, body)}


class ImpactTests(unittest.TestCase):
    def test_docs_only(self):
        self.assertEqual(result(["reader.md", "other.rst", "app/API.MD",
                                 "guide.mdx", "faq.adoc", "site/notes.markdown"]), {})

    def test_relevant_guide_only(self):
        self.assertEqual(result(["app/main.py", "README.md"]), {"reader": "pending"})
        self.assertEqual(result(["app/main.py", "reader.md"]), {"reader": "updated"})

    def test_each_group_requires_a_decision(self):
        files = ["app/data/main.py", "reader.md"]
        self.assertEqual(result(files), {"reader": "updated", "update": "pending"})
        self.assertEqual(result(files, "Docs-unchanged: update 仅减少内存占用，文件格式未变。"),
                         {"reader": "updated", "update": "explained"})

    def test_fallback_does_not_duplicate_specific_rules(self):
        config = {"groups": [
            {"id": "general", "paths": ["src/*"], "docs": ["a.md"], "fallback": True},
            {"id": "cli", "paths": ["src/cli.py"], "docs": ["b.md"]},
        ]}
        rows = check.assess({"src/cli.py", "src/misc.py"}, config, "")
        self.assertEqual([(r[0]["id"], r[1]) for r in rows],
                         [("cli", ["src/cli.py"]), ("general", ["src/misc.py"])])

    def test_unmapped_files(self):
        self.assertEqual(result(["new/path.xyz", "reader.md"]), {"unmapped": "pending"})
        self.assertEqual(result(["new/path.xyz"], "Docs-unchanged: unmapped Test fixture only."),
                         {"unmapped": "explained"})

    def test_examples_do_not_waive_a_check(self):
        line = "Docs-unchanged: reader "
        for body in (line, line+"  ", line+"<实际原因>", line+"N/A", line+"TODO",
                     "<!--"+line+"example -->", "> "+line+"example",
                     "```txt\n"+line+"example\n```", "~~~\n"+line+"example\n~~~"):
            with self.subTest(body=body):
                self.assertFalse(check.explanations(body))

    def test_template_has_no_waivers(self):
        template = check.ROOT / ".github/pull_request_template.md"
        self.assertEqual(check.explanations(template.read_text(encoding="utf-8")), set())

    def test_missing_guide_and_duplicate_id(self):
        config = {"groups": [{"id": "one", "paths": ["src/*"], "docs": ["missing.md"]}]}
        with tempfile.TemporaryDirectory() as tmp:
            with self.assertRaises(ValueError):
                check.validate(config, Path(tmp))
            (Path(tmp)/"missing.md").touch()
            config["groups"] *= 2
            with self.assertRaises(ValueError):
                check.validate(config, Path(tmp))

    def test_repository_paths(self):
        config = json.loads((check.HERE / "rules.json").read_text(encoding="utf-8"))
        check.validate(config)
        for rule in config["groups"]:
            for item in rule["docs"]:
                self.assertEqual(check.assess({item}, config, ""), [])
        self.assertTrue(check.assess({".github/documentation-impact/check.py"}, config, ""))

    def test_android_release_inputs(self):
        docs = {"keyboard/rime/README.md", "site/notes.MD", "offline/help.rst",
                "scripts/manual.adoc", "keyboard/docs/media/tone-demo.mp4",
                "site/notes.mdx", "site/notes.markdown", "docs/README.md",
                ".github/workflows/language-data.yml", "tools/android_changes.py",
                ".github/documentation-impact/rules.json",
                "keyboard/learning-content/learning.zip",
                "keyboard/learning-content/learning.sha256", "site/keyboard/sync-manifest.json"}
        self.assertNotIn("Android", check.report(docs, []))
        for path in ("site/dictionary.json.gz", "offline/data.json", "scripts/build.py",
                     "keyboard/tools/data/syllable-bigrams-ranked.txt"):
            with self.subTest(path=path):
                self.assertIn("Android", check.report(docs | {path}, []))

    def test_release_diff(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(check, "ROOT", Path(tmp)):
            def commit(message):
                check.git("add", "-A")
                check.git("-c", "user.name=Test", "-c", "user.email=test@example.invalid",
                          "-c", "commit.gpgsign=false", "commit", "-qm", message)

            def publish(before, after):
                return subprocess.check_output(
                    [sys.executable, script, before, after], cwd=tmp, text=True).strip()

            script = check.HERE.parents[1] / "tools/android_changes.py"
            check.git("init", "-q", "-b", "main")
            folder = Path(tmp) / "site"
            folder.mkdir()
            data = folder / "词表.json"
            data.write_text("[]")
            commit("base")
            (folder / "README.md").touch()
            commit("guide")
            self.assertEqual(publish("HEAD~1", "HEAD"), "false")
            data.rename(folder / "词表.md")
            commit("rename data to a guide")
            self.assertEqual(publish("HEAD~1", "HEAD"), "true")
            data.write_text("[1]")
            (folder / "notes.md").touch()
            commit("data and notes")
            self.assertEqual(publish("HEAD~1", "HEAD"), "true")
            (folder / "notes.md").unlink()
            commit("delete guide")
            self.assertEqual(publish("HEAD~1", "HEAD"), "false")
            self.assertEqual(publish("HEAD~2", "HEAD"), "true")

    def test_git_diff_uses_merge_base_and_both_sides_of_renames(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(check, "ROOT", Path(tmp)):
            def git(*args):
                return check.git("-c", "user.name=Test", "-c", "user.email=test@example.invalid",
                                 "-c", "commit.gpgsign=false", *args)
            git("init", "-q", "-b", "main")
            old = Path(tmp)/"old file.py"
            old.write_text("v1")
            git("add", ".")
            git("commit", "-qm", "base")
            git("branch", "topic")
            (Path(tmp)/"base-only.py").touch()
            git("add", ".")
            git("commit", "-qm", "advance base")
            git("switch", "-q", "topic")
            old.rename(Path(tmp)/"改名.py")
            git("add", "-A")
            git("commit", "-qm", "rename")
            (Path(tmp)/"untracked.py").touch()
            names = {"old file.py", "改名.py"}
            self.assertEqual(check.changes("main", "HEAD"), names)
            self.assertEqual(check.changes("main"), names | {"untracked.py"})

    def test_report_does_not_interpolate_body_or_filename_markup(self):
        changed = {"file<details>.py"}
        config = {"groups": []}
        rows = check.assess(changed, config, "Docs-unchanged: unmapped sample-text")
        report = check.report(changed, rows)
        self.assertNotIn("<details>", report)
        self.assertNotIn("sample-text", report)


if __name__ == "__main__":
    unittest.main()
