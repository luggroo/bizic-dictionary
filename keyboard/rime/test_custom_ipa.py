"""Independent expected commits for the opt-in Lua package, including Win32 IMM."""
from pathlib import Path
import subprocess
import sys

import ipa_corpus

SPELL = [
    ("enx", "en⁵⁵"), ("enf", "en³⁵"), ("enr", "en²¹"), ("env", "en⁵³"),
    ("ngaf", "ŋa³⁵"), ("ngenx", "ŋen⁵⁵"), ("sangx", "san⁵⁵"), ("menr", "men²¹"),
    ("songf", "suŋ³⁵"), ("pinr", "phin²¹"), ("wanx", "wan⁵⁵"), ("tianr", "thian²¹"),
    ("kuanx", "khuan⁵⁵"), ("qianf", "tɕhian³⁵"), ("xiongr", "ɕiuŋ²¹"), ("cunx", "tshun⁵⁵"),
    ("liex", "lie⁵⁵"), ("mor", "mo²¹"), ("pof", "pho³⁵"), ("ko", "kho⁵⁵"),
    ("dox", "to⁵⁵"), ("tox", "tho⁵⁵"), ("lox", "lo⁵⁵"), ("gox", "ko⁵⁵"), ("kox", "kho⁵⁵"),
    ("hox", "xo⁵⁵"), ("hux", "xu⁵⁵"), ("huax", "xua⁵⁵"), ("huanr", "xuan²¹"),
    ("huaix", "xuai⁵⁵"), ("huix", "xuei⁵⁵"), ("hax", "xa⁵⁵"), ("hxex", "ɣɤ⁵⁵"),
    ("gaf-hu", "ka³⁵xu⁵⁵"), ("zox", "tso⁵⁵"), ("cox", "tsho⁵⁵"), ("sox", "so⁵⁵"), ("rox", "zo⁵⁵"),
    ("gaf-bo-la", "ka³⁵po⁵⁵la⁵⁵"), ("gaf-lie", "ka³⁵lie⁵⁵"),
]
REVERSE = [
    ("wo", "ŋa³⁵"), ("xipingguo", "phin²¹ko⁵³ wo⁵⁵"), ("chiyu", "suŋ³⁵ ka³⁵"), ("kandianshi", "tian³⁵sɿ³⁵ pa⁵³"),
    ("jianjidan", "za²¹lie²¹ tha³⁵"), ("chiyu-lie", "suŋ³⁵ ka³⁵lie⁵⁵"),
]
DIRECT = [
    ("ph", "ph"), ("th", "th"), ("kh", "kh"), ("tsh", "tsh"), ("tjh", "tɕh"),
    ("pH", "pʰ"), ("tH", "tʰ"), ("kH", "kʰ"), ("tsH", "tsʰ"), ("tjH", "tɕʰ"),
    ("h", "h"), ("H", "ʰ"), ("h]]", "ʰ"), ("ph>>", "pʰ"), ("tjh<", "tɕ"), ("tjH<h", "tɕh"),
    ("tjha55tjHa55", "tɕha⁵⁵tɕʰa⁵⁵"), ("kha~35", "khã³⁵"), ("kHa~35", "kʰã³⁵"),
    ("nga24", "ŋa²⁴"), ("nga51", "ŋa⁵¹"), ("uo", "uo"), ("pf", "ɸ"), ("iee", "iɛ"), ("oo", "ɔ"), ("oong", "ɔŋ"), ("ang", "aŋ"), ("ing", "iŋ"),
    ("ng:55", "ŋ̍⁵⁵"), ("m:35", "m̩³⁵"), ("h|h", "hh"), ("nga35n>", "ŋa³⁵ŋ"),
]


def vectors(schema):
    if schema == "bizic_ipa":
        # Cover every unmodified shortcut, including letter alternatives for digits.
        sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
        from language_rules import shortcuts
        keep = [(k, v) for k, v in shortcuts().items() if k not in ("ph", "th", "kh", "tsh", "tjh", "^h")]
        assert len(keep) == 39
        return DIRECT + [("q" + k, "q" + v) for k, v in keep]
    if schema.startswith("bizic_ye"):
        return [("ngaf", "ngaf"), ("gaf-lie", "gaf-liex")]
    return {"bizic_phone": SPELL + REVERSE, "bizic_phone_spell": SPELL}[schema]


def check(probe):
    queries = [(schema, k, result) for schema in
               ("bizic_phone", "bizic_phone_spell", "bizic_ye", "bizic_ye_spell", "bizic_ipa")
               for k, result in vectors(schema)]
    queries += [("bizic", "wo", "ngá"), ("bizic_spell", "wo", "wō")]
    run = subprocess.run([*probe, "--all"], text=True, encoding="utf8", capture_output=True,
                         input="".join(f"{s} {k}\n" for s, k, _ in queries), check=True)
    if run.stderr:
        raise RuntimeError(run.stderr[:1500])
    for (s, k, expected), line in zip(queries, run.stdout.splitlines(), strict=True):
        header, *menu, commit = line.split("\t")
        assert header == s + " " + k and commit == "=" + expected, (line, expected)
        if s.startswith("bizic_phone"):
            for candidate in menu:
                text = candidate.split("|")[0]
                assert not any(part in text for part in ("ʰ", "iɛ", "ɛn", "aŋ", "ɜŋ", "ɔ", "uo", "iŋ", "ɸ")), line
        if s == "bizic_ipa":
            assert not {x.partition("|")[2].strip() for x in menu} & {"ph", "th", "kh", "tsh", "tjh", "^h"}
            if k == "h":
                assert "ʰ| H" in menu
    print(f"{len(queries)} personal package cases passed")
    ipa_corpus.check(probe, explicit_h=True)


if __name__ == "__main__":
    check(sys.argv[1:])
