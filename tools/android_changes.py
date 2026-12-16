"""Identify Android v1 inputs before building and again before uploading."""
import argparse
import os
import subprocess

DOC_SUFFIXES = (".md", ".markdown", ".mdx", ".rst", ".adoc")
SNAPSHOTS = {
    "keyboard/learning-content/learning.zip",
    "keyboard/learning-content/learning.sha256",
    "site/keyboard/sync-manifest.json",
}


def is_language_input(path):
    # Keep the push filters in language-data.yml in sync. Include deletions
    # and both ends of renames, even when the new name is documentation.
    return (path.startswith(("site/", "offline/", "scripts/", "keyboard/"))
            and not path.lower().endswith(DOC_SUFFIXES)
            and not path.startswith("keyboard/docs/")
            and path not in SNAPSHOTS)


def changed(before, after):
    raw = subprocess.check_output([
        "git", "diff", "--name-only", "--no-renames", "-z", before, after, "--",
    ])
    return any(is_language_input(os.fsdecode(path)) for path in raw.split(b"\0"))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("before")
    parser.add_argument("after")
    args = parser.parse_args()
    print("true" if changed(args.before, args.after) else "false")
