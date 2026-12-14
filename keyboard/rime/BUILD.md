# Rime 0.1.2

Build from the repository root with Python 3.10+ and Node.js 18+ in an empty
output directory. The ZIP files still work with the standard librime-lua
extension. Python and Node are build tools only.

```sh
python3 -X utf8 keyboard/rime/package.py packages
```

The desktop and iOS ZIP archives contain the same four schemas and Lua modules.
Only the desktop ZIP includes the optional patch for new installations. Keep generated
indexes and archives out of Git.

## Regenerate language rules

Edit `keyboard/tools/data/language-rules.json` for suffix forms, fixed tones,
nominal and terminal classes, chain exceptions, modal prefixes and IPA keys.
Root rows contain a base, gloss, optional fixed tone letter and marked form.
Modal rows provide the complete Ye and marked forms in the last two fields.
An empty fixed tone permits the listed tones. The marked display keeps the
unresolved base. The physical keyboard adds Shift letters and mobile number
aliases to the Web shortcuts. Android keeps its touch layout and long presses.

The converter projects the reviewed website notation profiles. Keyboard builders
request JSON with `node scripts/build-spelling-converter.cjs --json`. The first
mapping wins for each Ye syllable, including `yix` → `ji⁵⁵`. In PR #115 four
`yi` mappings were overwritten by later aliases without the initial `j`.
Rime dictionary IPA retains the 24 rising tone convention. The website converter
uses 35. Literal IPA preserves the digits typed. Missing mappings such as
`duox` stay empty in the dictionary IPA column.

```sh
# After editing the notation profiles
node scripts/build-spelling-converter.cjs
node scripts/test-spelling-converter.cjs
# After editing the notation profiles or keyboard rules
python3 keyboard/tools/generate_language_rules.py
python3 keyboard/tools/generate_language_rules.py --check
```

The generator updates marked Java and Web data blocks and the optional C++17
table in `keyboard/shared/src/language_rules_data.hpp`. The compatibility
builder generates Lua modules from the same Python projection. It reads the
shared dictionaries, Mandarin readings, verb hosts and OV frames directly.
Run the repository synchronization checks in [input-method-sync.md](../../docs/input-method-sync.md)
after rebuilding the affected consumers.

For IPA completions the experimental C++ session and Web use the same southern
`ħ` and `ʕ` prefix rules. In a southern entry `ħ` may match `h` with marks.
The `ʕ` prefix can also match `ħ` or `h` before the listed front vowels.
The production Android matcher keeps its existing literal consonants.
C++ normalizes only the IPA character inventory generated from the keys and
`ipa-completions.tsv`. A change to that inventory also needs regeneration.
The prefix matcher honors entered tones, allows omitted tones between
syllables and ranks relaxed nasal matches after strict prefix matches.

## Rule regression tests

With a JDK and C++17 compiler available, run the following commands. The
second one adds comparisons against a clean checkout of PR #115 at
`f099983b639a8e76c949a78e26cb5890f6dad0cd`.

```sh
python3 keyboard/tools/test_language_rules.py
python3 keyboard/tools/test_language_rules.py --baseline /path/to/pr115-worktree
```

The test checks ordered suffix menus from Java, JavaScript and C++, all
generated syllables and IPA shortcuts, and C++ versus Python IPA conversion
over distinct Ye dictionary forms. IPA prefix fixtures exercise the Web,
Java and C++ matchers, including two southern forms accepted only by Web
and the experimental core. Each completion entry is also queried in C++ with
decomposed vowels, omitted tones and optional nasalization. A missing IPA
mapping counts as uncovered
even when both implementations agree. The baseline comparison checks the
original Java and JS menus and every Lua lookup record, allowing only the
`yi` correction in IPA. The Lua translator also accepts the existing Web and
Android modal prefixes `do` and `def`.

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
