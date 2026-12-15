"""Round-trip existing northern and southern IPA targets through a real probe.

This is an encoder for tests only. The checked value is always the dictionary
transcription, never the result of a forward shortcut conversion.
"""
from collections import Counter
import json
from pathlib import Path
import re
import string
import subprocess
import sys
import unicodedata

DATA = Path(__file__).resolve().parents[1] / "tools/data"
IPA = json.loads((DATA / "language-rules.json").read_text(encoding="utf8"))["ipa"]
KEYS = {**IPA["codes"], **IPA["shift"]}
REVERSE = {c: c for c in string.ascii_lowercase if c not in KEYS}
for key, form in KEYS.items():
    REVERSE.setdefault(form, key)
REVERSE.update(zip(IPA["digits"], "12345", strict=True))
SYMBOLS = sorted(REVERSE, key=len, reverse=True)


def encode(phone, *, explicit_h=False):
    # Prefer natural runs ("nga35"). Only insert a boundary when another
    # shortcut would otherwise swallow part of the next token ("n|g").
    tokens = []
    at = 0
    while at < len(phone):
        if phone[at] == "\u0303" and at and phone[at - 1] in IPA["vowels"]:
            tokens.append("~")
            at += 1
            continue
        for symbol in SYMBOLS:
            # In the personal package an aspirated phone is two tokens.
            # The target IPA remains verbatim, including its superscript.
            if explicit_h and len(symbol) > 1 and symbol.endswith("ʰ"):
                continue
            if phone.startswith(symbol, at):
                tokens.append("H" if explicit_h and symbol == "ʰ" else REVERSE[symbol])
                at += len(symbol)
                break
        else:
            return None, phone[at]
    if not tokens or tokens[0][0].isdigit():
        return None, "initial"
    keys = ""
    for token in reversed(tokens):
        if any(len(k) > len(token) and (token + keys).startswith(k)
               for k in (*KEYS, *IPA["mobileDigits"])):
            keys = "|" + keys
        keys = token + keys
    return keys, None


def targets(*, explicit_h=False):
    seen = {}
    stats = {m: Counter() for m in "123"}
    omitted = Counter()
    for line in (DATA / "ipa/ipa-completions.tsv").read_text(encoding="utf8").splitlines():
        if not line or line.startswith("#"):
            continue
        mask, phone, _ = line.split("\t", 2)
        normalized = unicodedata.normalize("NFD", phone)
        stats[mask]["rows"] += 1
        if " " in phone or "-" in phone:
            stats[mask]["boundary"] += 1
            continue
        keys, missing = encode(normalized, explicit_h=explicit_h)
        if missing:
            stats[mask]["unsupported"] += 1
            omitted[missing] += 1
            continue
        stats[mask]["testable"] += 1
        if seen.setdefault(keys, normalized) != normalized:
            raise ValueError((keys, phone, seen[keys]))
    # Pin coverage independently of the shortcut table. Dropping a code
    # must not turn the rows that used it into silently skipped tests.
    minimum = {"1": 5622, "2": 835, "3": 7}
    if len(seen) < 5745 or any(stats[m]["testable"] < n for m, n in minimum.items()):
        raise ValueError(stats)
    print("IPA inventory", stats, "first unencoded characters", omitted)
    return seen


def corrected(keys):
    """At every position, type a different valid key, undo it, then retype."""
    def wrong(i, c):
        if c in "12345":
            return str(int(c) % 5 + 1)
        # Force a transient digraph where the preceding key permits one.
        if i and keys[i - 1] == "n" and c != "g":
            return "g"
        if i and keys[i - 1] in "tpksj" and c != "h":
            return "h"
        return "a" if c != "a" else "e"

    return "".join(wrong(i, c) + "<" + c for i, c in enumerate(keys))


def phrases(*, explicit_h=False):
    """Keep word boundaries, including the leading hyphen of a suffix."""
    north_south = Counter()
    missing = Counter()
    rows = []
    for line in (DATA / "ipa/ipa-completions.tsv").read_text(encoding="utf8").splitlines():
        if not line or line.startswith("#"):
            continue
        mask, phone, _ = line.split("\t", 2)
        if " " not in phone and "-" not in phone:
            continue
        normalized = unicodedata.normalize("NFD", phone)
        tokens = []
        for part in re.split("([- ])", normalized):
            if not part:
                continue
            if part in ("-", " "):
                tokens.append(part)
                continue
            keys, unknown = encode(part, explicit_h=explicit_h)
            if unknown:
                missing[unknown] += 1
                break
            tokens.append(keys)
        else:
            north_south[mask] += 1
            rows.append((tokens, normalized))
    if north_south["1"] < 320 or north_south["2"] < 143:
        raise ValueError((north_south, missing))
    print("IPA segmented rows", north_south, "first unencoded characters", missing)
    return rows


def replay(probe, check_stderr, keys):
    run = subprocess.run(probe, check=True, text=True, encoding="utf8", capture_output=True,
                         input="".join(f"bizic_ipa {k}\n" for k in keys))
    if check_stderr:
        check_stderr(run.stderr)
    elif run.stderr:
        raise RuntimeError(run.stderr[:1500])
    commits = []
    for key, line in zip(keys, run.stdout.splitlines(), strict=True):
        if line.split("\t", 1)[0] != f"bizic_ipa {key}" or "\t=" not in line:
            raise AssertionError((key, line))
        commits.append(line.rsplit("\t=", 1)[-1])
    return commits


def check(probe, check_stderr=None, *, explicit_h=False):
    rows = targets(explicit_h=explicit_h)
    for label, traces in (("corpus", rows), ("retype", {corrected(k): v for k, v in rows.items()})):
        if len(traces) != len(rows):
            raise AssertionError("IPA edit trace collision")
        for (keys, expected), actual in zip(traces.items(), replay(probe, check_stderr, traces), strict=True):
            if unicodedata.normalize("NFD", actual) != expected:
                raise AssertionError((keys, expected, actual))
        print(f"IPA {label}: {len(traces)} distinct commits ({sum(map(len, traces))} keys) passed")

    # Each segment is a separate librime commit. The Windows editor test
    # additionally sends the delimiters through a live input context.
    segmented = phrases(explicit_h=explicit_h)
    parts = [k for seq, _ in segmented for k in seq if k not in ("-", " ")]
    output = iter(replay(probe, check_stderr, parts))
    for seq, expected in segmented:
        actual = "".join(k if k in ("-", " ") else next(output) for k in seq)
        if unicodedata.normalize("NFD", actual) != expected:
            raise AssertionError((seq, expected, actual))
    print(f"IPA phrase parts: {len(parts)} commits ({sum(map(len, parts))} keys) passed")


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] in ("--write", "--write-with-edits"):
        rows = targets()
        if sys.argv[1] == "--write-with-edits":
            rows.update({corrected(k): v for k, v in rows.items()})
        Path(sys.argv[2]).write_text("".join(f"{k}\t{v}\n" for k, v in rows.items()), encoding="utf8")
        print(f"Wrote {len(rows)} IPA targets")
    else:
        check(sys.argv[1:])
