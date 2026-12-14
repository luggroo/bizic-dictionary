"""Both Rime adapters use the same key handling, segmentation and candidate menu."""

def write_schemas(out, native=False):
    modes = []
    for suffix, title in [
        ("", "调号"),
        ("_ye", "叶式"),
        ("_phone", "音标词典"),
        ("_ipa", "IPA 直打"),
    ]:
        direct = suffix == "_ipa"
        mode = ("bizic_native" if native else "bizic") + suffix
        modes.append(mode)
        if native:
            title = "原生 · " + title
            translator = "bizic_translator"
        else:
            translator = "lua_translator@*" + ("bizic_direct" if direct else "bizic_lookup")
        letters = "abcdefghijklmnopqrstuvwxyz"
        alphabet = letters + ("ABCDEFGHIJKLMNOPQRSTUVWXYZ12345~:|^" if direct else "-")
        (out / (mode + ".schema.yaml")).write_text(f'''# coding: utf-8
schema:
  schema_id: {mode}
  name: "土家语 · {title}"
  version: "0.1.2"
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
    - {translator}
menu:
  page_size: 6
speller:
  alphabet: "{alphabet}"
  initials: "{letters + letters.upper() if direct else alphabet}"
  delimiter: ""
ascii_composer:
  switch_key:
    Shift_L: noop
    Shift_R: noop
    Caps_Lock: clear
key_binder:
  bindings:
    - {{ when: has_menu, accept: comma, send: Page_Up }}
    - {{ when: has_menu, accept: period, send: Page_Down }}
''', encoding='utf-8')
    return modes
