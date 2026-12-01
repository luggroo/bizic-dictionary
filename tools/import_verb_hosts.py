"""Export documented northern verb hosts and homographs from the dictionary snapshot."""
import gzip
import json
import sys
from pathlib import Path
from ime_dictionary_index import keyboard_rows

assets = Path("shared/bundle/Assets")
source = json.loads(gzip.decompress(Path(sys.argv[1]).read_bytes()))
parts = {a["id"]: a.get("pos", "") for w in source["words"] for a in w.get("attestations", [])}
verbs = {"vt.", "vi.", "v.", "动词", "及物动词", "不及物动词"}
rows = {}
for row, _ in keyboard_rows(assets/"words.tsv", assets/"northern-words.tsv"):
    if row["kind"] != "tujia" or not row["word"].isalpha():
        continue
    pos = parts.get(row["id"].split("@")[0], "")
    rows[row["id"]] = (row["word"], row["diacritic"], pos in verbs, int(row["frequency"] or 0))
forms = {r[0] for r in rows.values() if r[2]}
for key, (ye, marked, verb, frequency) in sorted(rows.items()):
    if ye in forms:
        print(key, ye, marked, int(verb), frequency, sep="\t")
