const assert = require('node:assert/strict');
require('../site/spelling-converter/rules.js');
require('../site/spelling-converter/engine.js');

const { convert, separator } = globalThis.BizicSpelling;
const schemes = ['ipa', 'ye', 'accent', 'brassett'];
const rows = globalThis.BizicSpellingRules;
for (const [source, from] of schemes.entries()) {
  for (const [target, to] of schemes.entries()) {
    if (from === to) continue;
    const expected = new Map();
    for (const row of rows) {
      if (!expected.has(row[source])) expected.set(row[source], row[target]);
      if (to === 'ipa') assert.doesNotMatch(row[target], /f/);
    }
    for (const [input, output] of expected) {
      const parts = convert(input, from, to);
      assert.equal(parts.length, 1, `${from}: ${input}`);
      assert.equal(parts[0].value, output, `${from}: ${input} → ${to}`);
    }
  }
}

const result = (text, from, to) =>
  convert(text, from, to).map(part => part.value ?? part.literal ?? part.source).join('');
assert.equal(result('bifzixkax，\nkax-i', 'ye', 'ipa'), 'pi³⁵tsɿ⁵⁵kʰa⁵⁵，\nkʰa⁵⁵i');
assert.equal(result('gaf-liex', 'ye', 'ipa'), 'ka³⁵liɛ⁵⁵');
assert.equal(result('gaf - liex', 'ye', 'ipa'), 'ka³⁵ - liɛ⁵⁵');
assert.equal(result('gaf-liex', 'ye', 'accent'), 'gá-liē');
assert.equal(result('bixbifbirbiv', 'ye', 'ipa'), 'pi⁵⁵pi³⁵pi²¹pi⁵¹');
assert.equal(result('bí', 'accent', 'ipa'), 'pi³⁵');
assert.equal(result('pi35pi³⁵pi˧˥pi24pi²⁴pi˨˦', 'ipa', 'ye'), 'bif'.repeat(6));
assert.equal(result("pi24tsɿ55k'a55", 'ipa', 'ye'), 'bifzixkax');
assert.equal(result('bi\u0301zi\u0304ka\u0304', 'accent', 'brassett'), 'bi2zi1ka1');
assert.equal(result('kʰa˥˥', 'ipa', 'accent'), 'kā');
assert.equal(result('huf huix', 'ye', 'ipa'), 'ɸu³⁵ ɸuei⁵⁵');
assert.equal(result('fu24 ɸuei55', 'ipa', 'ye'), 'huf huix');
assert.equal(result('hu²', 'brassett', 'ipa'), 'ɸu³⁵');
assert.equal(result('yix yī', 'ye', 'ipa'), 'ji⁵⁵ yī');
assert.equal(result('yī', 'accent', 'ipa'), 'ji⁵⁵');
assert.equal(result('rev', 'ye', 'ipa'), 'zɤ⁵¹');
assert.equal(convert('rie', 'ye', 'ipa')[0].issue, true);
assert.equal(separator('kā', 'ā', 'accent'), "'");
assert.equal(separator('kān', 'gā', 'accent'), "'");
console.log('PASS: Brassett spelling, single reading, bilabial fricative, tone input and punctuation');
