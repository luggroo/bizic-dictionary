"""Build the standalone Rime files from the checked-out keyboard snapshot."""

import json
import os
import re
import shutil
import sys
from collections import Counter, defaultdict
from functools import lru_cache
from pathlib import Path


here = Path(__file__).resolve().parent
root = here.parents[1]
sys.path.insert(0, str(root / "keyboard/tools"))
from check_ipa import check_generated_ipa
from default_ipa import PROFILE, converter_rules
from ov_evidence import mandarin_readings
from ov_phrases import compile_phrases, render

assets = root / "keyboard/shared/bundle/Assets"
app = root / "keyboard/app/src/main/assets"
out = Path(os.environ.get("BIZIC_OUT", here / "dist"))
lua = out / "lua"
lua.mkdir(parents=True, exist_ok=True)


def rows(p):
    for s in p.read_text(encoding="utf-8").splitlines():
        yield s.split("\t")


def norm(s):
    return re.sub("[^a-z]", "", s.lower())


def q(s):
    return json.dumps(s, ensure_ascii=False)


rules = converter_rules()
# Use the converter's public readings unchanged, including its first-choice
# spelling where more than one source form maps to the same Ye syllable.
ipa = {}
for phone, ye, _, _ in rules:
    ipa.setdefault(ye, phone)


@lru_cache(None)
def trans(s):
    # Ye contains syllable-initial x/r. Use dynamic segmentation over full reviewed syllables.
    def word(w):
        d = {len(w): ""}
        for i in reversed(range(len(w))):
            for j in range(i + 1, min(len(w), i + 10) + 1):
                if w[i:j] in ipa and j in d:
                    d[i] = ipa[w[i:j]] + d[j]
                    break
        return d.get(0, "")

    parts = [word(t) if t.isalpha() else t for t in re.split("([ -])", s) if t]
    if not all(parts):
        return ""
    return "".join(PROFILE["suffixSeparator"] if part == "-" else part for part in parts)


hosts = {r[0] for r in rows(app / "verb-hosts.tsv") if r[3] == "1"}
han = mandarin_readings()
records = {}
exact_phrases = set()
index = defaultdict(dict)


def put(code, rec, rank):
    if code and (rec not in index[code] or rank > index[code][rec]):
        index[code][rec] = rank


count = 0
for f in ("words.tsv", "northern-words.tsv"):
    for r in rows(assets / f):
        if r[0] == "stedt-rn-455031" or r[8] != "tujia" or not r[1] or not r[11]:
            continue
        count += 1
        id, y, plain, a = r[0], r[1], r[10], r[11]
        gloss = (r[9] or r[3].split("；")[0])[:22]
        freq = int(r[7] or 0)
        score = (
            min(freq, 110) * 15
            - 150 * (r[14] == "plainHanLoan")
            - 55 * y.startswith("-")
            + 10 * (f == "words.tsv")
        )
        rec = (y, a, gloss, id in hosts, "")
        put(norm(y), rec, score + 3000)
        put(norm(plain), rec, score + 1900)
        records[id] = r
        for n, g in enumerate(dict.fromkeys([gloss] + re.split("[；;，、]", r[3]))):
            h = re.split("[（(]", g)[0].strip()
            if not h:
                continue
            for p, w in han.get(h, {}).items():
                if p and len(h) > 1:
                    exact_phrases.add(p)
                if p:
                    put(
                        p,
                        (y, a, h[:22], id in hosts, ""),
                        score + min(700, w) + (400 if not n else 0),
                    )
# Shared phrase projection. Keep productive guesses out of prefix completions.
projection = list(compile_phrases(records, hosts, readings=han))
# Generate short completions only when there is room, without loading a large trie on iOS.
best = defaultdict(list)
for k, v in index.items():
    top = max(v, key=v.get)
    for i in range(1, min(len(k), 6)):
        best[k[:i]].append((v[top] - len(k) * 20, top))
print("OV by origin", Counter(p.source for p in projection))
for phrase in projection:
    label = phrase.label
    if phrase.source == "composed":
        label += " · 组合"
    # A composed row has two IDs. A whole entry has its own ID first,
    # optionally followed by the matching object and verb for suffixes.
    ids = phrase.ids if phrase.source == "composed" else phrase.ids + phrase.components
    rec = (
        render(phrase, records, 1),
        render(phrase, records, 11),
        label,
        phrase.ids[0] in hosts and not phrase.components,
        " ".join(ids),
    )
    prior = index[phrase.code].get((*rec[:3], phrase.ids[0] in hosts, ""), 0)
    # Keep even an unrelated exact homophone ahead of a guess.
    put(phrase.code, rec, 6000 + prior if phrase.source != "composed" else -1000)
    exact_phrases.add(phrase.code)
# A complete OV input must not be reinterpreted as a suffix on a shorter homophone.
(lua / "bizic_ov.lua").write_text(
    "return {hosts={\n"
    + "".join(
        "[" + q(rid) + "]=true,\n"
        for rid in sorted({p.components[-1] for p in projection if p.components})
        if rid in hosts
    )
    + "},codes={\n"
    + "".join(
        "[" + q(code) + "]=true,\n" for code in sorted({x.code for x in projection})
    )
    + "}}\n"
)
buckets = defaultdict(list)


def line(rec):
    y, a, g, verb, ids = rec
    return "|".join([y, a, trans(y), g.replace("|", "/"), "v" if verb else "n", ids])


for k in sorted(index.keys() | best.keys()):
    hits = sorted(index.get(k, {}), key=index[k].get, reverse=True)
    seen = set()
    exact = []
    extra = []
    for rec in hits:
        if rec[:3] in seen:
            continue
        seen.add(rec[:3])
        exact.append(line(rec))
    if len(exact) < 3 and k not in exact_phrases:
        for _, rec in sorted(best[k], reverse=True):
            if rec[:3] in seen or rec[0].startswith("-"):
                continue
            seen.add(rec[:3])
            extra.append(line(rec))
            if len(extra) + len(exact) >= 3:
                break
    buckets[k[0]].append(k + "\t" + "\t".join(exact) + "#" + "\t".join(extra))
for letter, data in buckets.items():
    raw = "\n" + "\n".join(data) + "\n"
    assert "]===]" not in raw
    (lua / ("bizic_idx_" + letter + ".lua")).write_text(
        "return [===[\n" + raw + "]===]\n"
    )
print(count, "rows", len(index), "keys", len(buckets), "shards")
# Read the same suffix definitions and ASCII codes used by the website.
js = (root / "site/keyboard/verb-endings.js").read_text(encoding="utf-8")
with (lua / "bizic_endings.lua").open("w") as fp:
    print("return {ipa_separator=" + q(PROFILE["suffixSeparator"]) + ",", file=fp)
    for block in ["root", "modals"]:
        items = re.search("const " + block + r"=\[(.*?)\];", js, re.S)[1]
        for b, g, f, a in re.findall(r"\['(.*?)','(.*?)','(.*?)','(.*?)'\]", items):
            ye = (
                [f]
                if block == "modals"
                else [b + f]
                if f
                else ["niexxix", "nierxir"]
                if b == "niexi"
                else [b + "x", b + "r"]
            )
            for i, y in enumerate(ye):
                print(
                    "{"
                    + ",".join(map(q, [b, g, y, (a or b) if i == 0 else "", trans(y)]))
                    + "},",
                    file=fp,
                )
    print("}", file=fp)
check_generated_ipa(lua, rules)

ascii_js = (
    (root / "site/keyboard/ipa.js")
    .read_text(encoding="utf-8")
    .split("const codes =", 1)[1]
    .split("});", 1)[0]
)
codes = dict(re.findall(r"'?([a-z:^]+)'?:'([^']+)'", ascii_js))
# Prefer the shared ASCII spelling. Keep C as the shape cue for sj; the
# other capital keys supply symbols that have no shared spelling.
capitals = {"B": "β", "C": "ɕ", "D": "ð", "L": "ɬ", "S": "ʂ", "T": "ʈ", "U": "ʊ", "Z": "ʐ"}
assert codes["ng"] == "ŋ" and codes["sj"] == capitals["C"]
assert set(codes.values()) & set(capitals.values()) == {"ɕ"}
codes.update(capitals)
(lua / "bizic_codes.lua").write_text(
    "return {\n" + "".join("[" + q(k) + "]=" + q(v) + ",\n" for k, v in codes.items()) + "}\n"
)
for f in here.glob("bizic*.lua"):
    shutil.copy(f, lua / f.name)
for mode, title in [
    ("bizic", "调号"),
    ("bizic_ye", "叶式"),
    ("bizic_phone", "音标词典"),
    ("bizic_ipa", "IPA 直打"),
]:
    direct = mode == "bizic_ipa"
    letters = "abcdefghijklmnopqrstuvwxyz"
    initials = letters + ("".join(capitals) + "^" if direct else "-")
    alphabet = initials + ("12345~:|" if direct else "")
    # The digits are tones in direct IPA, not candidate labels.
    menu = 'page_size: 8\n  alternative_select_labels: ["", "", "", "", "", "", "", ""]' if direct else "page_size: 6"
    navigation = """
    - { when: has_menu, accept: Tab, send: Down }
    - { when: has_menu, accept: Shift+Tab, send: Up }""" if direct else ""
    (out / (mode + ".schema.yaml")).write_text(f'''# coding: utf-8
schema:
  schema_id: {mode}
  name: "土家语 · {title}"
  version: "0.1.4"
  author: [luggroo]
switches:
  - name: ascii_mode
    reset: 0
    states: [土, 英]
engine:
  processors:
    - ascii_composer
    - speller
    - key_binder
    - selector
    - navigator
    - express_editor
  segmentors: [ascii_segmentor, abc_segmentor, fallback_segmentor]
  translators:
    - lua_translator@*{"bizic_direct" if direct else "bizic_lookup"}
menu:
  {menu}
speller:
  alphabet: "{alphabet}"
  initials: "{initials}"
  delimiter: ""
ascii_composer:
  switch_key:
    Shift_L: noop
    Shift_R: noop
    Caps_Lock: clear
key_binder:
  bindings:
    - {{ when: has_menu, accept: comma, send: Page_Up }}
    - {{ when: has_menu, accept: period, send: Page_Down }}{navigation}
''')
