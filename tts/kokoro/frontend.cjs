// The generated converter is shared with the dictionary and Android reader.
// Resolve the dictionary spelling before applying any Kokoro substitutions.
'use strict';
require('../../site/spelling-converter/rules.js');
require('../../site/spelling-converter/engine.js');
const { BizicSpelling, BizicDefaultIPA } = globalThis;
const superscript = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const tones = new Map(
  Object.entries(BizicDefaultIPA.tones).map(([key, values]) => [
    Array.from(values[0], (d) => superscript[Number(d)]).join(''),
    key,
  ]),
);
const arrows = { x: '→', f: '↗', r: '↓', v: '↘' };

function readWords(source, scheme = 'ye') {
  if (!BizicSpelling.schemes.includes(scheme)) throw Error('未知记音体系');
  const words = [];
  for (const raw of source.trim().normalize('NFC').replaceAll('＊', '*').split(/\s+/u)) {
    let mark = /^[*~]/u.test(raw) ? raw[0] : '';
    let token = raw.slice(mark.length);
    // Existing Kokoro clients may write the Ye tone classes as 1–4.
    if (scheme === 'ye') token = token.replace(/[1-4]/g, (n) => 'xfrv'[Number(n) - 1]);
    if (!token || /--|^-|-$/.test(token)) throw Error('请检查词界和调号 ' + raw);
    let current;
    for (const part of BizicSpelling.convert(token, scheme, 'ipa')) {
      if (part.literal === ' ') {
        current = undefined;
        continue;
      }
      if (part.literal === BizicDefaultIPA.suffixSeparator && part.literal !== undefined) continue;
      if (part.issue || !part.value) throw Error('无法解析龙山读音 ' + raw);
      for (const syllable of BizicSpelling.convert(part.value, 'ipa', 'ipa')) {
        const ipa = syllable.value || '';
        const pitch = ipa.match(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/u)?.[0];
        const tone = tones.get(pitch);
        const ye = BizicSpelling.convert(ipa, 'ipa', 'ye')[0]?.value;
        if (!tone || !ye) throw Error('音节缺调或未收录 ' + raw);
        if (!current) {
          current = { word: '', ipa: '', mark, raw, units: [] };
          words.push(current);
          mark = '';
        }
        current.units.push({ ipa, body: ipa.slice(0, -pitch.length), tone });
        current.ipa += ipa;
        current.word += ye;
      }
    }
    if (!current) throw Error('空词或边界异常 ' + raw);
  }
  return words;
}

// R8.1 acoustic approximations. These outputs are model inputs only.
// Keep the canonical vowel and nasal coda in each unit's IPA field.
function acousticBody(body) {
  return body
    .replace(/(?:ɛ|a)[nŋ]$/u, 'aŋ')
    .replace(/ɜŋ$/u, 'eŋ')
    .replace(/ɔŋ$/u, 'uŋ')
    .replace(/iu$/u, 'iou')
    .replace(/u?ɔ$/u, 'o')
    .replace(/^ɸ/u, 'x')
    .replace(/^ȵ/u, 'n')
    .replaceAll('ɿ', 'ɨ')
    .replaceAll('ɯ', 'ɨ')
    .replaceAll('tɕ', 'ʨ')
    .replaceAll('ts', 'ʦ')
    .replaceAll('g', 'ɡ');
}

function encodeWord(reading, vocab) {
  const notes = [];
  const labels = reading.units.map(({ ipa, body, tone }) => {
    const phones = acousticBody(body);
    for (const char of phones) {
      if (!Object.hasOwn(vocab, char) || '$→↗↓↘'.includes(char)) {
        throw Error('Kokoro 无对应符号 ' + char + '（' + ipa + '）');
      }
    }
    if (phones !== body) notes.push(body + ' → ' + phones);
    return phones + arrows[tone];
  });
  const change = [];
  if (reading.word === 'pongrnir' && labels.join('') === 'pʰuŋ↓ni↓') {
    change.push([4, -2], [5, -2]);
    notes.push('pongrnir · 缩短鼻尾过渡');
  }
  return { labels, notes, text: labels.join(''), change };
}

module.exports = { readWords, encodeWord };
