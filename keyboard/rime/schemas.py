"""Both Rime adapters use the same key handling, segmentation and candidate menu."""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "tools"))
from language_rules import physical_alphabet


def write_schemas(out, native=False, *, codes=None, personal=False):
    modes = []
    outputs = [("", "调号"), ("_ye", "叶式"), ("_phone", "音标")]
    # Keep the original IDs for reverse lookup and the default selection.
    variants = [(suffix + tail, title) for suffix, title in outputs
                for tail in ("", "_spell")]
    for suffix, title in variants + [("_ipa", "IPA 直打")]:
        direct = suffix == "_ipa"
        reverse = not direct and not suffix.endswith("_spell")
        name = f"毕兹语·{title}" + ("·汉查土" if reverse else "")
        mode = ("bizic_native" if native else "bizic") + suffix
        modes.append(mode)
        if native:
            translator = "bizic_translator"
        else:
            translator = "lua_translator@*" + ("bizic_direct" if direct else "bizic_lookup")
        initials, alphabet = physical_alphabet(direct, codes)
        # The digits are tones in direct IPA, not candidate labels.
        menu = 'page_size: 8\n  alternative_select_labels: ["", "", "", "", "", "", "", ""]' if direct else "page_size: 6"
        if reverse:
            menu += "\nbizic:\n  first_page_variants: 2"
        # Rime inserts labelled switches immediately after the active scheme.
        # Keep Caps Lock and reset, but leave slots 1-3 for the three IPA modes.
        states = "" if personal else "    states: [土, 英]\n"
        navigation = """
    - { when: has_menu, accept: Tab, send: Down }
    - { when: has_menu, accept: Shift+Tab, send: Up }""" if direct else ""
        (out / (mode + ".schema.yaml")).write_text(f'''# coding: utf-8
schema:
  schema_id: {mode}
  name: "{name}"
  version: "0.1.5"
  author: [luggroo]
switches:
  - name: ascii_mode
    reset: 0
{states}engine:
  processors:
    - ascii_composer
    - speller
    - key_binder
    - selector
    - navigator
    - express_editor
  segmentors: [ascii_segmentor, abc_segmentor, fallback_segmentor]
  translators:
    - {translator}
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
''', encoding='utf-8')
    return modes
