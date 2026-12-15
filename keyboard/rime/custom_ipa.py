"""Optional personal notation for a Rime Lua package. Never change the source IPA."""

import re

# Insert these before the stock schemes, preserving every other scheme.
FIRST = ("bizic_phone_spell", "bizic_phone", "bizic_ipa")


def desktop_patch(modes):
    order = [*FIRST, *(s for s in modes if s not in FIRST)]
    if sorted(order) != sorted(modes):
        raise ValueError("Missing personal IPA schema")
    return "patch:\n" + "".join(
        f'  "schema_list/@before {i}": {{schema: {s}}}\n' for i, s in enumerate(order)
    )


PITCHES = {"x": "⁵⁵", "f": "³⁵", "r": "²¹", "v": "⁵³"}
PITCH_PATTERN = re.compile("[⁰¹²³⁴⁵⁶⁷⁸⁹]+")

# Replace nasal finals before open vowels. In particular, iɛn must not become
# ien, and ɔŋ must not become oŋ. The initial ŋ in ŋa or ŋɜŋ is unrelated.
DISPLAY = (
    ("iɛn", "ian"), ("uɛn", "uan"), ("ɛn", "an"),
    ("aŋ", "an"), ("ɜŋ", "en"), ("ɔŋ", "uŋ"), ("iŋ", "in"),
    ("iɛ", "ie"), ("uɔ", "o"), ("ɔ", "o"), ("ɸ", "x"), ("ʰ", "h"),
)
PLAIN_H = frozenset(("ph", "th", "kh", "tsh", "tjh"))


def display(ipa):
    if ipa:
        tones = PITCH_PATTERN.findall(ipa)
        if not tones or any(t not in PITCHES.values() for t in tones):
            raise ValueError(f"Unexpected dictionary pitch in {ipa!r}")
    for source, target in DISPLAY:
        ipa = ipa.replace(source, target)
    return ipa


def explicit_aspiration(codes):
    # Move the independent aspiration mark to H. Preserve all other h digraphs.
    if {key for key, value in codes.items() if len(value) > 1 and value.endswith("ʰ")} != PLAIN_H:
        raise ValueError("Review new aspiration shortcuts before building this profile")
    result = {key: value for key, value in codes.items() if key not in PLAIN_H}
    if "H" in result:
        raise ValueError("H already assigned")
    result["H"] = result.pop("^h")
    return result
