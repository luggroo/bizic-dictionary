# Rime 0.1.2

Build from the repository root with Python 3.10 or newer. Use an empty output directory.

```sh
python3 -X utf8 keyboard/rime/package.py packages
```

The desktop and iOS ZIP archives contain the same four schemas and Lua modules.
Only the desktop ZIP includes the optional patch for new installations. Keep generated
indexes and archives out of Git. The builder consumes the keyboard assets, Mandarin
readings, spelling converter, website IPA codes and verb endings. Changes to the
JavaScript data format require checking the parser.

OV compilation also reads site/dictionary.json.gz, site/data.json.gz and the
northern tables in docs/reference-grammar.md. The Rime archives contain only
the resulting input indexes. See [ARCHITECTURE.md](ARCHITECTURE.md) for the
evidence rules and the temporary ov.tsv audit format.

## Local checks

On Debian 13 install g++, unzip, librime-dev, librime-bin, librime-plugin-lua
and rime-prelude. The test uses a temporary profile. For a nonstandard installation,
set RIME_DATA_DIR and RIME_PLUGIN_DIR and configure the compiler and library paths.

```sh
bash keyboard/rime/test.sh
```

The test builds and deploys both archives with librime and simulates enabling
the schemes after iOS import. It checks candidate comments, selections and commits
for both profiles. The full comparison reads all Rime candidate pages, including
guesses ranked below dictionary homophones. It also runs the existing C++ Lexicon
against temporary TSVs and checks spelling, gloss, both lexical IDs and suffixes. No Android
application assets are overwritten. The coverage set comes from the same phrase
rules. See verify.py for independent examples and comparison-keys.txt for additional
inputs to replay. These tests do not cover native installation, appearance or mobile
memory use.
