#!/usr/bin/env python3
"""Idempotently import the three reviewed Tujia monographs into site/data.json.gz
and site/dictionary.json.gz, including exact-tone and systematic Southern
tone-variant cognate merge groups and lexicalToneVariants."""
import csv
import gzip
import hashlib
import json
import re
import subprocess
import unicodedata
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
RESEARCH = ROOT / 'research' / 'tujia-southern-books'
BOOK_SOURCES = ('luxi-li-2000', 'nanbu-xiang', 'zhang-jun-2006')
MERGE_KEY = 'tujia-books-2026'

EXPECTED_SHA256 = {
    'luxi-li-2000-vocab.tsv': '493e66c0ee6af565b04583860882aa7f00b393eba197e60237e57285395c76b8',
    'luxi-li-2000-sentences.tsv': '02b9c6feccb0b51c49e8d2052c927c8c70fe799b6afe21c8c94fc95f524f0380',
    'nanbu-xiang-comparative.tsv': 'd0e4f3df08032300cc90b8d19200107493dc8eadbb25d1979f37e972f2d89d9b',
    'nanbu-xiang-swadesh.tsv': 'f17b9f09f8b0908aaac59085030f04ee35aa08cfe0ca930d8995489874ec485b',
    'nanbu-xiang-sentences.tsv': '4107ceaec382534b447a932a764be2c034d186d43bdebcbceee478b4b0fce594',
    'zhang-jun-2006-vocab.tsv': '601f5a87502bfb966aab08cc150039c9106439616fdd9744351d2223f2eac420',
}

for fname, expected in EXPECTED_SHA256.items():
    raw_bytes = (RESEARCH / fname).read_bytes()
    actual = hashlib.sha256(raw_bytes).hexdigest()
    if actual != expected:
        raise RuntimeError(f'SHA-256 mismatch for {fname}: expected {expected}, got {actual}')

SOUTH_ONSETS = {
    'tɕʰ': ('q','ch'), 'tsʰ': ('c','ch'), 'pʰ': ('p','ph'), 'tʰ': ('t','th'), 'kʰ': ('k','kh'),
    'dʑ': ('jj','j'), 'dz': ('zz','j'), 'tɕ': ('j','c'), 'ts': ('z','c'),
    'p': ('b','p'), 't': ('d','t'), 'k': ('g','k'), 'b': ('bb','b'), 'd': ('dd','d'), 'g': ('gg','g'),
    'm': ('m','m'), 'n': ('n','n'), 'ɲ': ('ni','ni'), 'ȵ': ('ni','ni'), 'ŋ': ('ng','ng'),
    'f': ('f','f'), 's': ('s','s'), 'z': ('r','r'), 'ɕ': ('x','s'), 'ʑ': ('y','y'),
    'x': ('h','h'), 'ɣ': ('hx','gh'), 'ħ': ('h','h'), 'ʕ': ('h','h'),
    'l': ('l','l'), 'w': ('w','w'), 'j': ('y','y'), 'ʔ': ("'","'"), '': ('','')
}
SOUTH_RIMES = {
    'i':'i','e':'e','a':'a','o':'o','u':'u','y':'ü','ɯ':'eu','ʉ':'eu','ɨ':'ıi','ɿ':'rı',
    'ei':'ei','ai':'ai','au':'au','ao':'au','aɨ':'au','aɯ':'au',
    'ie':'ie','ɨe':'e','ɯe':'e','ia':'ia','io':'io','iu':'iu','iɯ':'ieu','iʉ':'ieu',
    'iau':'iau','iaɨ':'iau','iaɯ':'iau','ue':'ue','ua':'ua','uei':'uei','ui':'uei','uai':'uai','uo':'uo',
    'ye':'üe','ya':'üa','yi':'üi',
    'ĩ':'in','ẽ':'en','ã':'an','õ':'on','ũ':'un','ỹ':'ün',
    'iã':'ian','iõ':'ion','uẽ':'uen','uã':'uan','uĩ':'uin','yĩ':'üin','yã':'üan','yẽ':'üen'
}
SOUTH_TONES = {'55':'\u0304','33':'','35':'\u0301','21':'\u0300','13':'\u030c'}
SOUTH_ORDER = sorted(SOUTH_ONSETS.keys(), key=len, reverse=True)
N_ONSETS = {'tɕʰ':'q','tsʰ':'c','pʰ':'p','tʰ':'t','kʰ':'k','tɕ':'j','ts':'z','p':'b','t':'d','k':'g','m':'m','n':'n','ȵ':'n','ɲ':'n','ŋ':'ng','l':'l','f':'f','s':'s','z':'r','ɕ':'x','x':'h','ɣ':'hx','w':'w','j':'y','':''}
N_ORDER = sorted(N_ONSETS.keys(), key=len, reverse=True)
N_RIMES = {'i':'i','e':'e','a':'a','o':'o','u':'u','ɨ':'i','ɿ':'i','ɯ':'i','ɨe':'e','ɯe':'e','ɨu':'ou','ɯu':'ou','iəɯ':'iu','əɯ':'ou','ei':'ei','ai':'ai','au':'ao','iao':'iao','iau':'iao','iu':'iu','iɯ':'iu','ie':'ie','ia':'ia','io':'io','ua':'ua','ue':'ue','uei':'ui','ui':'ui','uai':'uai','uo':'o','ĩ':'in','ẽ':'en','ã':'ang','ũ':'ong','iã':'ian','iũ':'iong','uã':'uan','uẽ':'un','in':'in','en':'en','an':'ang','ian':'ian','uan':'uan','un':'un','oŋ':'ong','ioŋ':'iong'}

class bsm:
    SOUTH_ONSETS = SOUTH_ONSETS
    SOUTH_RIMES = SOUTH_RIMES
    SOUTH_TONES = SOUTH_TONES
    SOUTH_ORDER = SOUTH_ORDER
    @staticmethod
    def plain_tones(s):
        return unicodedata.normalize('NFC', str(s)).translate(str.maketrans('⁰¹²³⁴⁵⁶⁷⁸⁹', '0123456789'))
    @staticmethod
    def norm_asp(s):
        return re.sub(r"(tɕ|tʂ|tʃ|ts|dʑ|dz|ʦ|ʨ|ʧ|ʥ|ʈ|ɖ|p|b|t|d|k|g|q|c|ɟ)(?:h|['’ʻ])", r"\1ʰ", s)
    @staticmethod
    def south_norm(raw, source=''):
        t = bsm.plain_tones(raw).replace('u̵','ʉ').replace('ɡ','g').replace('ɑ','a').replace('ʦ','ts').replace('ʣ','dz').replace('ʨ','tɕ').replace('ʥ','dʑ').replace('ǳ','dz')
        t = t.replace('t͡s','ts').replace('t͡ɕ','tɕ').replace('d͡ʑ','dʑ').replace('d͡z','dz')
        if source.startswith('stedt-'): t = t.replace('h̄','ħ').replace('ẖ','ħ')
        return unicodedata.normalize('NFC', bsm.norm_asp(t))
    @staticmethod
    def south_y_rime(onset, rime):
        return re.sub(r'^i(?=[aeiouüêı])', '', rime) if onset == 'y' else rime
    @staticmethod
    def pinyin_palatal_core(core):
        return re.sub(r'^(jj|[jqx])(?=[aeouê])', r'\1i', core, flags=re.I)
    @staticmethod
    def strip_notes(s):
        s = bsm.plain_tones(s)
        s = re.sub(r'[（(][^）)]*[\u4e00-\u9fff][^）)]*[）)]', ' ', s)
        s = re.sub(r'[①②③④⑤⑥⑦⑧⑨⑩“”〈〉]', '', s)
        s = re.sub(r'P(ʻ|ʰ|[a-z])', lambda m: 'p' + m.group(1), s)
        return unicodedata.normalize('NFC', s.replace('ʻ', 'ʰ').replace('’', 'ʰ'))
    @staticmethod
    def split_variants(s):
        s = bsm.strip_notes(s)
        out = []
        for p in re.split(r'或|[/／|｜;；]', s):
            p = re.sub(r'[\u4e00-\u9fff].*$', '', p).replace('(',' ').replace(')',' ').replace('（',' ').replace('）',' ').strip()
            if re.search(r'[0-9]', p): out.append(p)
        return out
    @staticmethod
    def prep_luxi(raw):
        s = bsm.norm_asp(raw).replace('iᴇ̃','iẽ').replace('iᴇ','ie').replace('ᴇ̃','ẽ').replace('ᴇi','ei').replace('ᴇ','e')
        s = re.sub(r'54\b','55',s); s = re.sub(r'23\b','13',s); s = re.sub(r'34\b','35',s); s = re.sub(r'12\b','13',s)
        s = re.sub(r'([a-zA-Z\u00c0-\u02ff])2(?=\s|$)', r'\121', s)
        s = s.replace('m̩','mu').replace('ʔ','')
        s = re.sub(r'(^|[\s-])h', r'\1ħ', s)
        s = s.replace('yæ̃','yã').replace('iæ̃','iã').replace('uæ̃','uã').replace('æ̃','ã').replace('iɛ̃','iã').replace('ɛ̃','ẽ').replace('iæ','iã')
        s = s.replace('ũ','õ').replace('ɐu','au').replace('iɐu','iau').replace('iao','iau').replace('ao','au')
        s = s.replace('øĩ','uẽ').replace('oi','uei').replace('eia','ia').replace('aɯ','au').replace('ãu','au').replace('aɩ','ai').replace('ɩe','ɨe').replace('ɪe','ɨe').replace('ɩ','ɨ').replace('ɪ','i')
        return unicodedata.normalize('NFC', s)
    @staticmethod
    def prep_south_lx(raw):
        s = bsm.norm_asp(raw).replace('tʂʰ','tsʰ').replace('tʂ','ts').replace('tʃʰ','tɕʰ').replace('tʃ','tɕ').replace('t̬h','tʰ').replace('k̬h','kʰ').replace('t̬','t').replace('ʃ','ɕ').replace('̬','')
        s = s.replace('ᴇ̃','ẽ').replace('uᴇ','ue').replace('ᴇ','ai').replace('m̩','mu').replace('ʔ','')
        s = s.replace('iaŋ','iã').replace('uaŋ','uã').replace('aŋ','ã').replace('ioŋ','iõ').replace('oŋ','õ')
        s = s.replace('ian','iã').replace('uan','uã').replace('yan','yã').replace('an','ã')
        s = s.replace('in','ĩ').replace('en','ẽ').replace('yn','ỹ').replace('ũ','õ').replace('ɯu','ʉ').replace('ɯ̃','ẽ')
        s = s.replace('we','ue').replace('ʈ','t').replace('ɖ','d').replace('ɛ','e')
        s = s.replace('55','T55').replace('53','T53').replace('51','T53').replace('31','T31')
        return unicodedata.normalize('NFC', s.replace('T55','33').replace('T53','55').replace('T31','55'))
    @staticmethod
    def prep_phon_pl(raw):
        s = bsm.norm_asp(raw).replace('ˀ','').replace('⁺','').replace('ʔ','')
        s = s.replace('yoʉ','y').replace('ioʉ','iʉ').replace('oʉ','ʉ').replace('iaʉ','iau').replace('aʉ','au')
        s = s.replace('yei','y').replace('ɨi','ɨ').replace('ii','ɨ')
        s = s.replace('yæ̃','yã').replace('uæ̃','uã').replace('iæ̃','iã').replace('æ̃','ã').replace('iũ','iõ').replace('ũ','õ')
        s = s.replace('vu','u').replace('ɸu','fu').replace('eŋ','ẽ').replace('iɨ','i')
        return unicodedata.normalize('NFC', s.replace('53','55').replace('45','35'))
    @staticmethod
    def to_ye(raw, tmap, e_cap='ai'):
        s = bsm.norm_asp(bsm.strip_notes(raw)).replace('ᴇ', e_cap).replace('iᴇ', 'ie').replace('tʂʰ', 'tsʰ').replace('tʂ', 'ts')
        out = []
        for base, tone in re.findall(r'([^\s0-9~～|｜/／,，;；()（）\[\]⁇?]+)([0-9]+)', s):
            if tone not in tmap: return None
            on = next(o for o in N_ORDER if base.startswith(o))
            r = base[len(on):]
            rm = N_RIMES.get(r)
            if not rm: return None
            yo = N_ONSETS[on]
            if not on and rm.startswith('i'): yo = 'y'; rm = re.sub(r'^i(?=[aeou])', '', rm)
            elif not on and rm.startswith('u'): yo = 'w'; rm = re.sub(r'^u(?=[aeio])', '', rm)
            elif on == 'w': rm = re.sub(r'^u(?=[aeio])', '', rm)
            elif on == 'j': rm = re.sub(r'^i(?=[aeou])', '', rm)
            if yo in ('j','q','x') and rm and rm[0] in 'aeo': rm = 'i' + rm
            out.append(yo + rm + tmap[tone])
        return ''.join(out) if out else None

IPA_SUP = str.maketrans('0123456789', '⁰¹²³⁴⁵⁶⁷⁸⁹')

def normalize_ipa_js(value):
    t = unicodedata.normalize('NFC', str(value or ''))
    t = re.sub(r"(tɕ|tʂ|tʃ|ts|dʑ|dz|ʦ|ʨ|ʧ|ʥ|ʈ|ɖ|p|b|t|d|k|g|q|c|ɟ)(?:h|['’ʻ])", r"\1ʰ", t)
    t = re.sub(r'ɲ̟|ɲ|ɳ', 'ȵ', t)
    t = re.sub(r'([szʦʣǳ](?:[͜͡]?ʰ)?)ɨ(?![A-Za-z\u00c0-\u036f])', r'\1ɿ', t)
    t = re.sub(r'([ʂʐ](?:ʰ)?)ɨ(?![A-Za-z\u00c0-\u036f])', r'\1ʅ', t)
    t = re.sub(r'([^\s0-9⁰¹²³⁴⁵⁶⁷⁸⁹])([0-9]+)', lambda m: m.group(1) + m.group(2).translate(IPA_SUP), t)
    return unicodedata.normalize('NFC', t)

def ipa_identity(value):
    return re.sub(r'[\t \u00a0\u2009\u202f]+', ' ', normalize_ipa_js(value)).strip()

def dict_glosses_zh(value):
    syn = {'姐':'姐姐','哥':'哥哥','弟':'弟弟','妹':'妹妹','爸':'爸爸','妈':'妈妈','鼻':'鼻子','耳':'耳朵','眼':'眼睛','舌':'舌头','牙':'牙齿','脖':'脖子'}
    parts, depth, start = [], 0, 0
    text = str(value or '')
    for i, ch in enumerate(text):
        if ch in '（([': depth += 1
        elif ch in '）)]': depth = max(0, depth - 1)
        elif depth == 0 and ch in ';；/／':
            parts.append(text[start:i]); start = i + 1
    parts.append(text[start:])
    res, seen = [], set()
    for p in parts:
        p = p.strip()
        if not p: continue
        k = re.sub(r'\s+', ' ', unicodedata.normalize('NFKC', p).lower()).strip()
        k = syn.get(k, k)
        if k not in seen:
            seen.add(k)
            res.append(syn.get(p, p))
    return res

SYNONYMS = {
    '姐':'姐姐','哥':'哥哥','弟':'弟弟','妹':'妹妹','爸':'爸爸','妈':'妈妈','父亲':'爸爸','母亲':'妈妈',
    '鼻':'鼻子','耳':'耳朵','眼':'眼睛','舌':'舌头','牙':'牙齿','脖':'脖子',
    '星':'星星','米饭':'饭','旱地':'地','石头':'石','老虎':'虎','竹':'竹子','桃儿':'桃子','花儿':'花',
    '衣':'衣服','树':'树木','柴':'柴火','泪':'眼泪'
}
CHILD_WORDS = {
    '鼻子','耳朵','桌子','椅子','蚊子','裤子','鞋子','袜子','帽子','刀子','斧子','锤子','钳子','锯子',
    '钉子','绳子','箱子','篮子','瓶子','杯子','盘子','勺子','筷子','被子','席子','梳子','镜子','扇子',
    '柱子','房子','院子','村子','寨子','日子','影子','种子','果子','桃子','李子','杏子','柿子','橘子',
    '柚子','栗子','竹子','叶子','肚子','肠子','脑子','脖子','嗓子','胡子','辫子','瞎子','聋子','跛子',
    '疯子','傻子','矮子','胖子','瘦子','孙子','侄子','儿子'
}
def cognate_zh_keys(zh):
    s = re.sub(r'[（(][^）)]*[）)]', '', str(zh or ''))
    parts = [p.strip() for p in re.split(r'[;；/／、，,]', s) if p.strip()]
    res = set()
    for p in parts:
        res.add(p)
        if p in SYNONYMS: res.add(SYNONYMS[p])
        for k, v in SYNONYMS.items():
            if p == v: res.add(k)
        if p in CHILD_WORDS: res.add(p[:-1])
        if len(p) == 1 and (p + '子') in CHILD_WORDS: res.add(p + '子')
    return res

def parse_south_key(raw, source='yubao-60824', zero_y=True):
    text = bsm.south_norm(raw, source).strip().strip('/')
    tian = source in ('stedt-cb523fc3dc', 'stedt-cb523fc3dc:south')
    luxi = not tian and source != 'stedt-4fdbdbf516'
    out, pos = [], 0
    for m in re.finditer(r'([^0-9\s~～|｜/／,，;；()（）\[\]⁇?]+)([0-9]+|\?)', text):
        gap = text[pos:m.start()]
        if not re.match(r'^[\s~～|｜/／,，;；()（）\[\]-]*$', gap): return None
        on = next(o for o in bsm.SOUTH_ORDER if m.group(1).startswith(o))
        r = m.group(1)[len(on):]
        rime = bsm.SOUTH_RIMES.get(r)
        if r == 'ɨ̃' and on in ('l','n') and source.startswith('stedt-cb523fc3dc'): rime = 'en'
        if r == 'ɨ' and on in ('k','kʰ','g','x','ɣ','ħ','ʕ'): rime = 'i'
        shared = tian and r in ('i','ei','ɨ')
        if shared: rime = ('i' if on in ('k','kʰ','g','ŋ','x','ɣ') else 'ıi') if r == 'ɨ' else r
        if luxi and r == 'ɨ' and on in ('t','d'): rime = 'ei'
        if not tian and r == 'i' and on in ('ts','tsʰ','dz','s','z'): rime = 'rı'
        if not rime or m.group(2) not in bsm.SOUTH_TONES: return None
        nasal_ov = on in ('ɲ','ȵ') and rime.startswith('i')
        rnfd = unicodedata.normalize('NFD', r)
        if not on and rnfd.startswith('i'): ao = 'y'
        elif not on and rnfd.startswith('u'): ao = 'w'
        elif zero_y and not on and rnfd.startswith('y'): ao = 'y'
        elif nasal_ov: ao = 'n'
        else: ao = bsm.SOUTH_ONSETS[on][0]
        ar = 'i' if rime == 'rı' else rime
        ar = bsm.south_y_rime(ao, ar)
        if ao == 'w': ar = re.sub(r'^u(?=[aeiouüı])', '', ar)
        core = bsm.pinyin_palatal_core(ao + ar)
        out.append((core.lower(), m.group(2)))
        pos = m.end()
    tail = text[pos:]
    if not out or not re.match(r'^\s*[)）\]]*\s*$', tail): return None
    return tuple(out)

def south_tone_alternation_ok(t1, t2):
    if t1 == t2:
        return True
    if len(t1) != len(t2):
        return False
    n = len(t1)
    pair = {t1, t2}
    if n == 1:
        return {t1[0], t2[0]} in ({'35', '13'}, {'21', '33'})
    if n == 2:
        if t1[1] == t2[1] and t1[1] in ('55', '33') and {t1[0], t2[0]} == {'13', '21'}:
            return True
        if pair <= {('21', '21'), ('21', '13'), ('13', '21')}:
            return True
        if t1[1] == t2[1] and {t1[0], t2[0]} == {'35', '13'}:
            return True
        if t1[0] == t2[0] and {t1[1], t2[1]} == {'35', '13'}:
            return True
        if pair == {('35', '35'), ('13', '13')}:
            return True
        if t1[0] == t2[0] and {t1[1], t2[1]} == {'21', '33'}:
            return True
        if pair <= {('21', '21'), ('33', '33'), ('33', '21'), ('21', '33')}:
            return True
        if t1[1] == t2[1] and {t1[0], t2[0]} == {'33', '55'}:
            return True
        if pair in ({('33', '35'), ('55', '13')}, {('33', '13'), ('55', '35')}):
            return True
        return False
    diffs = [i for i in range(n) if t1[i] != t2[i]]
    if len(diffs) == 1:
        i = diffs[0]
        dp = {t1[i], t2[i]}
        if i == 0 and dp in ({'13', '21'}, {'35', '13'}, {'33', '55'}):
            return True
        if i > 0 and dp in ({'35', '13'}, {'21', '13'}, {'21', '33'}):
            return True
        if i == 0 and n >= 3 and t1[1] == t2[1] == '55' and dp == {'13', '21'}:
            return True
    if len(diffs) == 2 and all({t1[i], t2[i]} in ({'35', '13'}, {'21', '33'}) for i in diffs):
        return True
    return False

yb_en = json.loads((SITE / 'yubao-english.json').read_text(encoding='utf-8'))['glosses']

def lookup_en(zh):
    z = '; '.join(dict_glosses_zh(zh))
    if z in yb_en: return yb_en[z]
    clean = re.sub(r'[（(][^）)]*[）)]', '', z).strip()
    if clean in yb_en: return yb_en[clean]
    return ''

# Probe clean baseline canonical Southern & Northern entries (excluding BOOK_SOURCES and MERGE_KEY)
node_probe = r"""
const fs=require('fs'),path=require('path'),vm=require('vm'),zlib=require('zlib');
const root=process.argv[1];
const bookSources=new Set(['luxi-li-2000','nanbu-xiang','zhang-jun-2006']);
const ctx=vm.createContext({console,URL,URLSearchParams,Map,Set,WeakMap,window:{addEventListener(){}},localStorage:{getItem:()=>null},document:{addEventListener(){}},fetch:async name=>({ok:true,json:async()=>JSON.parse(fs.readFileSync(path.join(root,name),'utf8'))})});
const files=['brassett-grammar.js','grammar-data.js','comparison-merge.js','research.js','grammar-dialects.js','south-zhou-phonology.js','notation-profiles.js','ipa-normalize.js','notation-ui.js','southern-notation.js','longshan-texts.js','corpus-player.js','corpus-search.js','grammar-integrated.js','grammar-evidence.js','grammar-notation.js','grammar-reviewed-data.js','grammar-xiaren-data.js','grammar-glosses.js','grammar-reviewed.js','yubao.js','semantic-categories.js','lexical-reviews.js','word-classes.js','word-merge-groups.js','han-tujia-cross-source-groups.js','lexical-variant-groups.js','semantic-gloss-reviews.js','longshan-sense-groups.js','lexical-form-reviews.js','word-merge.js','editorial-notes.js','spelling-boundaries.js','notation-pairs.js','ui-translations.js','content-translations.js','word-index.js','entry-pronunciations.js','word-entry.js'];
for(const f of files)vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const cut=Math.min(...["window.addEventListener('popstate'","document.addEventListener("].map(s=>app.indexOf(s)).filter(i=>i>=0));
vm.runInContext(app.slice(0,cut),ctx,{filename:'app.js'});
(async()=>{
 const data=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root,'data.json.gz'))));
 const dict=JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root,'dictionary.json.gz'))));
 data.sources=data.sources.filter(s=>!bookSources.has(s.id));
 data.corpus=data.corpus.filter(c=>!bookSources.has(c.source));
 dict.words=dict.words.filter(w=>!bookSources.has(w.source));
 if(dict.sourceMergeGroups)delete dict.sourceMergeGroups['tujia-books-2026'];
 Object.assign(data,dict);
 await ctx.loadYubao(data);ctx.normalizeIPAData(data);
 ctx.data=data;vm.runInContext('D=data;removeExcludedSource(D);S=Object.fromEntries(D.sources.map(s=>[s.id,s]));',ctx);
 ctx.mergeDictionaryWords(data);
 const splitIds=new Set();
 for(const r of vm.runInContext('LEXICAL_FORM_REVIEWS',ctx)){
   if(r.splits?.length||r.groups?.length>1)for(const g of r.groups)splitIds.add(data.wordAliases[g.id]||g.id);
 }
 vm.runInContext("spellingDisplay='ye';southernDisplay='accent';",ctx);
 const south=[],north=[];
 for(const w of data.words){
   const kind=ctx.wordVarietyInfo(w).kind;
   if(kind==='south'){
     const atts=(w.attestations||[]).filter(a=>a.dialect==='南部');
     const terms=atts.map(a=>[a.source,a.correctedTerm||a.term]);
     const srcs=[...new Set(atts.map(a=>a.source))];
     south.push({id:w.id,zh:w.zh,en:w.en||'',terms,sources:srcs,split:splitIds.has(w.id)});
   }else if(kind==='longshan'&&!splitIds.has(w.id)&&!w.lexicalFamily&&w.id!=='w639'&&w.id!=='stedt-rn-206013'){
     const ye=ctx.completeSpellings(w).filter(v=>!v.ambiguous).map(v=>v.text);
     if(ye.length)north.push({id:w.id,zh:w.zh,en:w.en||'',ye});
   }
 }
 process.stdout.write(JSON.stringify({south,north}));
})();
"""
probe_out = subprocess.check_output(['node', '-e', node_probe, str(SITE)], text=True)
existing = json.loads(probe_out)
print(f"Baseline canonical entries probed: {len(existing['south'])} south, {len(existing['north'])} eligible longshan")

sources = [
    {
        'id': 'luxi-li-2000',
        'title': '李敬忠（2000）《泸溪土家语》',
        'mime_type': 'application/pdf',
        'url': 'https://drive.google.com/file/d/1AaqnluOSJppJ2aZKkkM8WKYsWcV_kLjO/view',
        'originalBook': 'https://drive.google.com/file/d/1AaqnluOSJppJ2aZKkkM8WKYsWcV_kLjO/view',
        'dialect': '南部',
        'locations': ['泸溪潭溪'],
        'topics': ['语音与音系', '词汇与词义', '语料与口述'],
        'kind': '词表',
        'status': '词条已结构化',
        'grammarScope': 'south',
        'path': '专著',
        'text': '',
        'description': '李敬忠著《泸溪土家语》，中央民族大学出版社，2000 年。调查点为湖南省泸溪县潭溪镇（下都、铺竹、波洛寨），收录分类词汇表 2,135 条与短句对照 285 条。',
        'dialectBasis': '南部土家语，泸溪县潭溪镇（下都、铺竹、波洛寨）',
    },
    {
        'id': 'nanbu-xiang',
        'title': '向亮《南部土家语研究》',
        'mime_type': 'application/pdf',
        'url': 'https://drive.google.com/file/d/1aqjmcrjgmJLzIpFsqKlIJ72r0uS1_Hle/view',
        'originalBook': 'https://drive.google.com/file/d/1aqjmcrjgmJLzIpFsqKlIJ72r0uS1_Hle/view',
        'dialect': '南北比较',
        'locations': ['泸溪潭溪', '龙山'],
        'topics': ['语音与音系', '词汇与词义', '历史与比较', '语料与口述'],
        'kind': '比较词表',
        'status': '词条已结构化',
        'grammarScope': 'comparison',
        'path': '专著',
        'text': '',
        'description': '向亮著《南部土家语研究》。南部材料调查点为泸溪县潭溪镇（且己、大陂流、婆罗寨），附南北方言比较词汇表 1,135 条、斯瓦迪士核心词 202 条及句式实例 169 条。',
        'dialectBasis': '南部土家语（泸溪县潭溪镇且己、大陂流、婆罗寨），附北部龙山比较词表',
    },
    {
        'id': 'zhang-jun-2006',
        'title': '张军（2006）《土家语语音研究》',
        'mime_type': 'application/pdf',
        'url': 'https://drive.google.com/file/d/1aIA5xECYEvu2tzi2_kHE90J9tiKCh_L5/view',
        'originalBook': 'https://drive.google.com/file/d/1aIA5xECYEvu2tzi2_kHE90J9tiKCh_L5/view',
        'dialect': '南北比较',
        'locations': ['泸溪潭溪', '龙山'],
        'topics': ['语音与音系', '词汇与词义', '历史与比较'],
        'kind': '比较词表',
        'status': '词条已结构化',
        'grammarScope': 'comparison',
        'path': '博士论文',
        'text': '',
        'description': 'Zhang Jun (2006), A Phonological Study of the Tujia Language, PhD dissertation, Hong Kong University of Science and Technology. 收录南部泸溪潭溪婆落寨与北部龙山多谷村双点对照词表 2,652 组。',
        'dialectBasis': '南部泸溪潭溪婆落寨、北部龙山多谷村双点对照词表',
    },
]

def build_word_object(eid, source_id, dialect, location, raw_ipa, zh_raw, locator, notice='', category=''):
    zh = '; '.join(dict_glosses_zh(zh_raw))
    if not zh:
        return None
    en = lookup_en(zh)
    variants = bsm.split_variants(raw_ipa)
    ipa_texts = []
    seen_keys = set()
    for v in (variants if variants else [raw_ipa]):
        norm_v = normalize_ipa_js(v)
        k = ipa_identity(norm_v)
        if k and k not in seen_keys:
            seen_keys.add(k)
            ipa_texts.append(norm_v)
    if not ipa_texts:
        norm_v = normalize_ipa_js(raw_ipa)
        if not ipa_identity(norm_v):
            return None
        ipa_texts = [norm_v]
    att = {
        'id': eid, 'source': source_id, 'term': raw_ipa, 'zh': zh, 'en': en,
        'pos': '', 'scheme': 'IPA', 'locator': locator, 'alt': '', 'notice': notice,
        'dialect': dialect, 'collection': '专著词表', 'category': category, 'language': '土家语',
    }
    if en:
        att['enTranslation'] = {'method': 'editorial-translation', 'basis': '同汉语词目的已有英译'}
    forms = list(dict.fromkeys([*ipa_texts, raw_ipa]))
    return {
        'id': eid, 'source': source_id,
        'term': ipa_texts[0] if len(ipa_texts) == 1 else ' ~ '.join(ipa_texts),
        'zh': zh, 'en': en, 'pos': '', 'scheme': 'IPA', 'locator': locator, 'alt': '', 'notice': notice,
        'dialect': dialect, 'location': location, 'category': category, 'language': '土家语',
        'collection': '专著词表', 'attestations': [att],
        'sourceIds': [source_id], 'schemes': ['IPA'], 'dialects': [dialect],
        'collections': ['专著词表'], 'positions': [''], 'categories': [category or ''],
        'forms': forms, 'glosses': [en] if en else [], 'zhVariants': [zh],
        'notations': {
            'ye': [], 'brassett': [], 'accent': [],
            'ipa': [{'text': text, 'method': 'source', 'profile': source_id, 'attestationIds': [eid]} for text in ipa_texts],
        },
    }

new_words = []
new_words_by_id = {}
south_candidates = []
north_new = []

PROTECTED_YUBAO_HEADS = {
    'yubao-60824-v-0916', 'yubao-60824-v-1681', 'yubao-60824-v-1811', 'yubao-60824-v-0428',
    'yubao-60824-v-2635', 'yubao-60824-v-2663', 'yubao-60824-v-2664', 'yubao-60824-v-2665',
    'yubao-60824-v-2666', 'yubao-60824-v-2667'
}

for item in existing['south']:
    keys = set()
    for src, term in item['terms']:
        k = parse_south_key(term, src, zero_y=False)
        if k:
            keys.add(k)
    if keys:
        srcs = set(item.get('sources') or [])
        tag = 'existing:' + ','.join(sorted(srcs))
        south_candidates.append((True, item['id'], tag, srcs, cognate_zh_keys(item['zh']), keys, item['terms'], bool(item.get('split'))))

def add_new_word(w):
    new_words.append(w)
    new_words_by_id[w['id']] = w

# 1. Luxi Li 2000 (Southern)
luxi_rows = list(csv.reader((RESEARCH / 'luxi-li-2000-vocab.tsv').open(encoding='utf-8'), delimiter='\t'))[1:]
for idx, r in enumerate(luxi_rows, 1):
    pdf_p, pr_p, cat, core_flag, zh_raw, lit, ipa_raw, note, sic = (r + ['']*9)[:9]
    zh_raw, ipa_raw = zh_raw.strip(), ipa_raw.strip()
    if not zh_raw or not ipa_raw:
        continue
    eid = f'luxi-li-2000-w-{idx:04d}'
    notes = [x.strip() for x in [f'直译：{lit.strip()}' if lit.strip() else '', note.strip()] if x.strip()]
    w = build_word_object(eid, 'luxi-li-2000', '南部', '泸溪潭溪', ipa_raw, zh_raw, f'第 {pr_p} 页（PDF {pdf_p}）', '；'.join(notes), cat.strip())
    if not w:
        continue
    add_new_word(w)
    keys = {parse_south_key(bsm.prep_luxi(v), 'yubao-60824', True) for v in bsm.split_variants(ipa_raw)} - {None}
    if keys:
        south_candidates.append((False, eid, 'luxi-li-2000', {'luxi-li-2000'}, cognate_zh_keys(zh_raw), keys, [['luxi-li-2000', ipa_raw]], False))

# 2. Nanbu Xiang (Comparative: Southern + Northern; Swadesh: Southern)
xiang_cmp = list(csv.reader((RESEARCH / 'nanbu-xiang-comparative.tsv').open(encoding='utf-8'), delimiter='\t'))[1:]
for idx, r in enumerate(xiang_cmp, 1):
    pdf_p, pr_p, cat, num, zh_raw, n_ipa, s_ipa, sic = (r + ['']*8)[:8]
    zh_raw, n_ipa, s_ipa = zh_raw.strip(), n_ipa.strip(), s_ipa.strip()
    loc_base = f'比较词表 {num.strip()} · 第 {pr_p} 页（PDF {pdf_p}）' if num.strip() else f'第 {pr_p} 页（PDF {pdf_p}）'
    if zh_raw and s_ipa:
        eid = f'nanbu-xiang-w-{idx:04d}'
        w = build_word_object(eid, 'nanbu-xiang', '南部', '泸溪潭溪', s_ipa, zh_raw, loc_base, '', cat.strip())
        if w:
            add_new_word(w)
            keys = {parse_south_key(bsm.prep_south_lx(v), 'yubao-60824', True) for v in bsm.split_variants(s_ipa)} - {None}
            if keys:
                south_candidates.append((False, eid, 'nanbu-xiang:cmp', {'nanbu-xiang'}, cognate_zh_keys(zh_raw), keys, [['nanbu-xiang', s_ipa]], False))
    if zh_raw and n_ipa:
        eid_n = f'nanbu-xiang-n-{idx:04d}'
        w_n = build_word_object(eid_n, 'nanbu-xiang', '北部', '龙山', n_ipa, zh_raw, '龙山对照 · ' + loc_base, '', cat.strip())
        if w_n:
            add_new_word(w_n)
            yes = {bsm.to_ye(v, {'55':'x','35':'f','21':'r','53':'v','33':'x'}, 'ai') for v in bsm.split_variants(n_ipa)} - {None}
            if yes:
                north_new.append((eid_n, set(dict_glosses_zh(zh_raw)), yes, cognate_zh_keys(zh_raw)))

xiang_sw = list(csv.reader((RESEARCH / 'nanbu-xiang-swadesh.tsv').open(encoding='utf-8'), delimiter='\t'))[1:]
for idx, r in enumerate(xiang_sw, 1):
    pdf_p, pr_p, stage, num, zh_raw, s_ipa, sic = (r + ['']*7)[:7]
    zh_raw, s_ipa = zh_raw.strip(), s_ipa.strip()
    if not zh_raw or not s_ipa:
        continue
    eid = f'nanbu-xiang-sw-{idx:04d}'
    loc = f'斯瓦迪士{stage.strip().rstrip("：:")} {num.strip()} · 第 {pr_p} 页（PDF {pdf_p}）'
    w = build_word_object(eid, 'nanbu-xiang', '南部', '泸溪潭溪', s_ipa, zh_raw, loc, '', '斯瓦迪士核心词')
    if w:
        add_new_word(w)
        keys = {parse_south_key(bsm.prep_south_lx(v), 'yubao-60824', True) for v in bsm.split_variants(s_ipa)} - {None}
        if keys:
            south_candidates.append((False, eid, 'nanbu-xiang:sw', {'nanbu-xiang'}, cognate_zh_keys(zh_raw), keys, [['nanbu-xiang', s_ipa]], False))

# 3. Zhang Jun 2006 (Poluozhai Southern + Duogu Northern)
zhang_rows = list(csv.reader((RESEARCH / 'zhang-jun-2006-vocab.tsv').open(encoding='utf-8'), delimiter='\t'))[1:]
for idx, r in enumerate(zhang_rows, 1):
    pdf_p, pr_p, cat, num, zh_raw, s_ipa, n_ipa, sic = (r + ['']*8)[:8]
    zh_raw, s_ipa, n_ipa = zh_raw.strip(), s_ipa.strip(), n_ipa.strip()
    loc_base = f'词汇 #{num.strip()} · 第 {pr_p} 页（PDF {pdf_p}）'
    if zh_raw and s_ipa:
        eid = f'zhang-jun-2006-s-{idx:04d}'
        w = build_word_object(eid, 'zhang-jun-2006', '南部', '泸溪潭溪', s_ipa, zh_raw, '婆落寨 · ' + loc_base, '', cat.strip())
        if w:
            add_new_word(w)
            keys = {parse_south_key(bsm.prep_phon_pl(v), 'yubao-60824', True) for v in bsm.split_variants(s_ipa)} - {None}
            if keys:
                south_candidates.append((False, eid, 'zhang-jun-2006', {'zhang-jun-2006'}, cognate_zh_keys(zh_raw), keys, [['zhang-jun-2006', s_ipa]], False))
    if zh_raw and n_ipa:
        eid_n = f'zhang-jun-2006-n-{idx:04d}'
        w_n = build_word_object(eid_n, 'zhang-jun-2006', '北部', '龙山', n_ipa, zh_raw, '龙山多谷村 · ' + loc_base, '', cat.strip())
        if w_n:
            add_new_word(w_n)
            yes = {bsm.to_ye(v, {'44':'x','24':'f','21':'r','53':'v','51':'v'}, 'ai') for v in bsm.split_variants(n_ipa)} - {None}
            if yes:
                north_new.append((eid_n, set(dict_glosses_zh(zh_raw)), yes, cognate_zh_keys(zh_raw)))

# ---------------------------------------------------------------------------
# Compute Cognate Merge Groups (Exact-tone + Systematic Southern Tone Variants)
# ---------------------------------------------------------------------------
merge_groups = []
s_meta = {}
by_skey = defaultdict(list)
by_cores = defaultdict(list)

for is_ex, eid, table_tag, srcs, zkeys, skeys, raw_terms, is_split in south_candidates:
    cores_to_tones = defaultdict(set)
    for k in skeys:
        cores = tuple(c for c, _ in k)
        tones = tuple(t for _, t in k)
        cores_to_tones[cores].add(tones)
        by_skey[k].append(eid)
    for cores in cores_to_tones:
        by_cores[cores].append(eid)
    s_meta[eid] = {
        'is_ex': is_ex,
        'tag': table_tag,
        'srcs': set(srcs),
        'zkeys': set(zkeys),
        'skeys': set(skeys),
        'cores_tones': {c: set(ts) for c, ts in cores_to_tones.items()},
        'terms': list(raw_terms),
        'split': is_split,
    }

parent = {eid: eid for eid in s_meta}
cluster_members = {eid: [eid] for eid in s_meta}

def head_rank(eid):
    if eid in PROTECTED_YUBAO_HEADS:
        return (0, eid)
    if s_meta[eid]['is_ex']:
        if eid.startswith('stedt-'):
            return (1, eid)
        return (2, eid)
    return (3, eid)

def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

def union(a, b):
    ra, rb = find(a), find(b)
    if ra == rb:
        return True
    if head_rank(rb) < head_rank(ra):
        ra, rb = rb, ra
    parent[rb] = ra
    cluster_members[ra].extend(cluster_members[rb])
    del cluster_members[rb]
    return True

# Pass 1: Exact-tone cognate merges
for skey, eids in by_skey.items():
    if len(eids) < 2:
        continue
    for i in range(len(eids)):
        for j in range(i + 1, len(eids)):
            a, b = eids[i], eids[j]
            ra, rb = find(a), find(b)
            if ra == rb:
                continue
            if s_meta[a]['is_ex'] and s_meta[b]['is_ex']:
                continue
            ex_a = [m for m in cluster_members[ra] if s_meta[m]['is_ex']]
            ex_b = [m for m in cluster_members[rb] if s_meta[m]['is_ex']]
            if ex_a and ex_b:
                srcs_a = set().union(*(s_meta[m]['srcs'] for m in ex_a))
                srcs_b = set().union(*(s_meta[m]['srcs'] for m in ex_b))
                if srcs_a & srcs_b:
                    continue
                if any(s_meta[m]['split'] or m in PROTECTED_YUBAO_HEADS for m in ex_a + ex_b):
                    continue
            if s_meta[a]['zkeys'] & s_meta[b]['zkeys']:
                union(a, b)

# Pass 2: Systematic Southern tone-variant / sandhi cognate merges (requiring >=1 monograph witness)
south_tone_variant_merges = 0
for cores, eids in by_cores.items():
    if len(eids) < 2:
        continue
    for i in range(len(eids)):
        for j in range(i + 1, len(eids)):
            a, b = eids[i], eids[j]
            ra, rb = find(a), find(b)
            if ra == rb:
                continue
            if not (s_meta[a]['zkeys'] & s_meta[b]['zkeys']):
                continue
            mem_a, mem_b = cluster_members[ra], cluster_members[rb]
            if all(s_meta[m]['is_ex'] for m in mem_a + mem_b):
                continue
            tags_a = {s_meta[m]['tag'] for m in mem_a}
            tags_b = {s_meta[m]['tag'] for m in mem_b}
            if tags_a & tags_b:
                continue
            ex_a = [m for m in mem_a if s_meta[m]['is_ex']]
            ex_b = [m for m in mem_b if s_meta[m]['is_ex']]
            if any(s_meta[m]['split'] for m in ex_a + ex_b):
                continue
            if ex_a and ex_b:
                srcs_a = set().union(*(s_meta[m]['srcs'] for m in ex_a))
                srcs_b = set().union(*(s_meta[m]['srcs'] for m in ex_b))
                if srcs_a & srcs_b:
                    continue
                if any(m in PROTECTED_YUBAO_HEADS for m in ex_a + ex_b):
                    continue
            tones_a = set().union(*(s_meta[m]['cores_tones'].get(cores, set()) for m in mem_a))
            tones_b = set().union(*(s_meta[m]['cores_tones'].get(cores, set()) for m in mem_b))
            if not tones_a or not tones_b:
                continue
            all_tones = tones_a | tones_b
            if all(south_tone_alternation_ok(t1, t2) for t1 in all_tones for t2 in all_tones):
                union(a, b)
                south_tone_variant_merges += 1

south_merged_groups = []
for root_id, members in list(cluster_members.items()):
    uniq = sorted(set(members), key=head_rank)
    if len(uniq) >= 2:
        merge_groups.append(uniq)
        south_merged_groups.append(uniq)

# Compute runtime accent|poj spellings for Southern groups with >=2 tone variants & for Southern sentences
spell_inputs = []
for grp in south_merged_groups:
    terms = []
    for m in grp:
        terms.extend(s_meta[m]['terms'])
    spell_inputs.append({'head': grp[0], 'terms': terms})

raw_sentences = []
luxi_sents = list(csv.reader((RESEARCH / 'luxi-li-2000-sentences.tsv').open(encoding='utf-8'), delimiter='\t'))[1:]
for idx, r in enumerate(luxi_sents, 1):
    pdf_p, pr_p, cat, zh_s, lit_s, ipa_s, sic = (r + ['']*7)[:7]
    zh_s, ipa_s = zh_s.strip(), ipa_s.strip()
    if not zh_s or not ipa_s:
        continue
    raw_sentences.append((
        f'luxi-li-2000-s-{idx:03d}', 'luxi-li-2000', f'短句 {idx:03d}', zh_s,
        normalize_ipa_js(ipa_s), ipa_s, f'直译：{lit_s.strip()}' if lit_s.strip() else '',
        '短句对照', int(pdf_p), int(pr_p) if pr_p.isdigit() else pr_p
    ))

xiang_sents = list(csv.reader((RESEARCH / 'nanbu-xiang-sentences.tsv').open(encoding='utf-8'), delimiter='\t'))[1:]
for idx, r in enumerate(xiang_sents, 1):
    pdf_p, pr_p, num, zh_s, lit_s, ipa_s, sic = (r + ['']*7)[:7]
    zh_s, ipa_s = zh_s.strip(), ipa_s.strip()
    if not zh_s or not ipa_s:
        continue
    raw_sentences.append((
        f'nanbu-xiang-s-{idx:03d}', 'nanbu-xiang', f'句式 {num.strip() or idx}', zh_s,
        normalize_ipa_js(ipa_s), ipa_s, f'直译：{lit_s.strip()}' if lit_s.strip() else '',
        '句式实例', int(pdf_p), int(pr_p) if pr_p.isdigit() else pr_p
    ))

node_spell = r"""
const fs=require('fs'),path=require('path'),vm=require('vm');
const root=process.argv[1];
const payload=JSON.parse(fs.readFileSync(0,'utf8'));
const ctx=vm.createContext({console,Map,Set,WeakMap,localStorage:{getItem:()=>null},document:{addEventListener(){}}});
for(const f of ['ipa-normalize.js','notation-profiles.js','notation-ui.js','southern-notation.js']){
 vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx,{filename:f});
}
const groups={};
for(const g of payload.groups){
 const w={attestations:g.terms.map(([source,term],i)=>({id:'a'+i,source,term,dialect:'南部'}))};
 const vals=ctx.southernNotationValues(w);
 if(vals.length>=2){
  groups[g.head]=vals.map(v=>({accent:v.accent,poj:v.poj,form:v.accent===v.poj?v.accent:v.accent+'|'+v.poj}));
 }
}
const sentences={};
for(const [id,source,raw] of payload.sentences){
 const sp=ctx.southernSpelling(raw,source);
 if(sp)sentences[id]=sp;
}
process.stdout.write(JSON.stringify({groups,sentences}));
"""
spelled = json.loads(subprocess.check_output(
    ['node', '-e', node_spell, str(SITE)],
    input=json.dumps({
        'groups': spell_inputs,
        'sentences': [[s[0], s[1], s[5]] for s in raw_sentences],
    }),
    text=True,
))
spelled_groups = spelled['groups']
spelled_sentences = spelled['sentences']

multi_reading_count = 0
directional_sandhi_count = 0
for grp in south_merged_groups:
    head = grp[0]
    vals = spelled_groups.get(head)
    if not vals or len(vals) < 2:
        continue
    book_members = [m for m in grp if m in new_words_by_id]
    if not book_members:
        raise RuntimeError(f'Southern tone-variant group {grp} lacks a monograph witness in dictionary.json.gz')
    shared_cores = set()
    tone_to_forms = defaultdict(list)
    for m in grp:
        for src, term in s_meta[m]['terms']:
            parts = bsm.split_variants(term) if src in BOOK_SOURCES else [term]
            for pt in parts:
                prepped = bsm.prep_luxi(pt) if src == 'luxi-li-2000' else bsm.prep_south_lx(pt) if src == 'nanbu-xiang' else bsm.prep_phon_pl(pt) if src == 'zhang-jun-2006' else pt
                k = parse_south_key(prepped, 'yubao-60824' if src in BOOK_SOURCES else src, zero_y=src in BOOK_SOURCES)
                if k:
                    shared_cores.add(tuple(c for c, _ in k))
    form_tones = {}
    for v in vals:
        acc = v['accent']
        matched_t = None
        for m in grp:
            for k in s_meta[m]['skeys']:
                t_seq = tuple(t for _, t in k)
                marks = [SOUTH_TONES[t] for t in t_seq]
                nfd_marks = [ch for ch in unicodedata.normalize('NFD', acc) if ch in ('\u0304','\u0301','\u0300','\u030c')]
                expected_marks = [mk for mk in marks if mk]
                if nfd_marks == expected_marks:
                    matched_t = t_seq
                    break
            if matched_t:
                break
        if matched_t:
            form_tones[v['form']] = matched_t
            if v['form'] not in tone_to_forms[matched_t]:
                tone_to_forms[matched_t].append(v['form'])

    distinct_forms = [v['form'] for v in vals]
    tone_set = set(tone_to_forms.keys())
    assigned = None
    if len(shared_cores) == 1 and len(form_tones) == len(distinct_forms) and len(tone_set) >= 2:
        cores_only = next(iter(shared_cores))
        if len(cores_only) == 2 and cores_only[0] in ('a', "'a") and tone_set == {('21', '55'), ('13', '55')}:
            assigned = {'underlying': tone_to_forms[('21', '55')], 'surface': tone_to_forms[('13', '55')]}
        elif len(cores_only) == 2 and ('21', '21') in tone_set and tone_set <= {('21', '21'), ('21', '13'), ('13', '21')}:
            surf = tone_to_forms.get(('21', '13'), []) + tone_to_forms.get(('13', '21'), [])
            assigned = {'underlying': tone_to_forms[('21', '21')], 'surface': surf}
        elif len(cores_only) == 2 and tone_set == {('35', '35'), ('13', '35')}:
            assigned = {'underlying': tone_to_forms[('35', '35')], 'surface': tone_to_forms[('13', '35')]}

    if assigned:
        new_words_by_id[book_members[0]]['lexicalToneVariants'] = assigned
        directional_sandhi_count += 1
    else:
        new_words_by_id[book_members[0]]['lexicalToneVariants'] = {'recorded': distinct_forms}
    multi_reading_count += 1

# B. Northern exact-tone cognate merges
ex_north_index = defaultdict(list)
for item in existing['north']:
    zset = set(dict_glosses_zh(item['zh']))
    for y in item['ye']:
        cy = re.sub(r"[\s'’\-]", '', y.lower())
        ex_north_index[cy].append((item['id'], zset))

attached_north = set()
north_to_existing = defaultdict(list)
for eid, zset, yes, _ in north_new:
    if not zset:
        continue
    targets = set()
    for y in yes:
        cy = re.sub(r"[\s'’\-]", '', y.lower())
        for tid, tzset in ex_north_index.get(cy, []):
            if zset <= tzset:
                targets.add(tid)
    if len(targets) == 1:
        tid = next(iter(targets))
        north_to_existing[tid].append(eid)
        attached_north.add(eid)

north_ex_merge_count = 0
for tid, nids in north_to_existing.items():
    merge_groups.append([tid, *nids])
    north_ex_merge_count += 1

rem_by_ye = defaultdict(list)
n_meta = {}
for eid, zset, yes, zkeys in north_new:
    if eid in attached_north:
        continue
    n_meta[eid] = zkeys
    for y in yes:
        rem_by_ye[re.sub(r"[\s'’\-]", '', y.lower())].append(eid)

n_parent = {eid: eid for eid in n_meta}
def nfind(x):
    while n_parent[x] != x:
        n_parent[x] = n_parent[n_parent[x]]
        x = n_parent[x]
    return x

for cy, eids in rem_by_ye.items():
    for i in range(len(eids)):
        for j in range(i + 1, len(eids)):
            a, b = eids[i], eids[j]
            if n_meta[a] & n_meta[b]:
                ra, rb = nfind(a), nfind(b)
                if ra != rb:
                    n_parent[rb] = ra

n_clusters = defaultdict(list)
for eid in n_meta:
    n_clusters[nfind(eid)].append(eid)

north_pair_merge_count = 0
for root_id, members in n_clusters.items():
    uniq = list(dict.fromkeys([root_id, *members]))
    if len(uniq) >= 2:
        merge_groups.append(uniq)
        north_pair_merge_count += 1

corpus_entries = []
for cid, src, code, title, ipa, orig_ipa, annotation, genre, pdf_p, pr_p in raw_sentences:
    sp = spelled_sentences.get(cid)
    text_lines = [title, f'/{ipa}/']
    if sp:
        text_lines.extend([sp['accent'], sp['poj']])
    corpus_entries.append({
        'id': cid,
        'source': src,
        'bookSentence': True,
        'code': code,
        'title': title,
        'ipa': ipa,
        'originalIPA': orig_ipa,
        'text': '\n'.join(text_lines),
        'annotation': annotation,
        'genre': genre,
        'dialect': '南部',
        'locations': ['泸溪潭溪'],
        'people': [],
        'audio': '',
        'page': pdf_p,
        'printedPage': pr_p,
        'spellings': [sp] if sp else [],
    })

# ---------------------------------------------------------------------------
# Write idempotently to site/data.json.gz and site/dictionary.json.gz
# ---------------------------------------------------------------------------
data_path = SITE / 'data.json.gz'
dict_path = SITE / 'dictionary.json.gz'
data = json.loads(gzip.decompress(data_path.read_bytes()).decode('utf-8'))
dictionary = json.loads(gzip.decompress(dict_path.read_bytes()).decode('utf-8'))

book_set = set(BOOK_SOURCES)
data['sources'] = [s for s in data['sources'] if s['id'] not in book_set] + sources
for topic_obj in data.get('topics', []):
    topic_obj['sources'] = [sid for sid in topic_obj['sources'] if sid not in book_set]
    for src in sources:
        if topic_obj['name'] in src['topics'] and src['id'] not in topic_obj['sources']:
            topic_obj['sources'].append(src['id'])

data['corpus'] = [c for c in data['corpus'] if c.get('source') not in book_set] + corpus_entries
data.setdefault('dictionaryImports', {})
data.setdefault('corpusImports', {})
data['dictionaryImports']['luxi-li-2000'] = {
    'sha256': EXPECTED_SHA256['luxi-li-2000-vocab.tsv'],
    'words': sum(1 for w in new_words if w['source'] == 'luxi-li-2000'),
}
data['dictionaryImports']['nanbu-xiang'] = {
    'comparativeSha256': EXPECTED_SHA256['nanbu-xiang-comparative.tsv'],
    'swadeshSha256': EXPECTED_SHA256['nanbu-xiang-swadesh.tsv'],
    'words': sum(1 for w in new_words if w['source'] == 'nanbu-xiang'),
}
data['dictionaryImports']['zhang-jun-2006'] = {
    'sha256': EXPECTED_SHA256['zhang-jun-2006-vocab.tsv'],
    'words': sum(1 for w in new_words if w['source'] == 'zhang-jun-2006'),
}
data['corpusImports']['luxi-li-2000'] = {
    'source': 'luxi-li-2000',
    'sha256': EXPECTED_SHA256['luxi-li-2000-sentences.tsv'],
    'sentences': sum(1 for c in corpus_entries if c['source'] == 'luxi-li-2000'),
}
data['corpusImports']['nanbu-xiang'] = {
    'source': 'nanbu-xiang',
    'sha256': EXPECTED_SHA256['nanbu-xiang-sentences.tsv'],
    'sentences': sum(1 for c in corpus_entries if c['source'] == 'nanbu-xiang'),
}

dictionary['words'] = [w for w in dictionary['words'] if w.get('source') not in book_set] + new_words
smg = dict(dictionary.get('sourceMergeGroups') or {})
smg.pop('tujia-books-supplement', None)
smg[MERGE_KEY] = merge_groups
dictionary['sourceMergeGroups'] = smg

def write_gz(path: Path, obj):
    payload = json.dumps(obj, ensure_ascii=False, separators=(',', ':')).encode('utf-8')
    path.write_bytes(gzip.compress(payload, compresslevel=9, mtime=0))

write_gz(data_path, data)
write_gz(dict_path, dictionary)

print(f'Updated {data_path.name} ({data_path.stat().st_size/1024/1024:.2f} MB) and {dict_path.name} ({dict_path.stat().st_size/1024/1024:.2f} MB)')
print(f'  New words: {len(new_words)} (South merges: {len(south_merged_groups)} [incl. {south_tone_variant_merges} tone-variant links; {multi_reading_count} multi-reading entries, {directional_sandhi_count} directional sandhi], North->existing: {north_ex_merge_count} [{len(attached_north)} witnesses], North<->North: {north_pair_merge_count})')
print(f'  Total mergeGroups[{MERGE_KEY!r}]: {len(merge_groups)}')
print(f'  New corpus sentences: {len(corpus_entries)}')
