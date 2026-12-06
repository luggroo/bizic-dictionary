'use strict';
const article = document.querySelector('article');
const id = new URLSearchParams(location.search).get('id');
function add(parent, tag, value) {
 const element = document.createElement(tag);
 element.textContent = value;
 parent.appendChild(element);
 return element;
}
async function readEntry(key) {
 if (!key || !/^[a-zA-Z0-9_-]+$/.test(key)) throw Error();
 let response = await fetch('../prepared/entries/' + key + '.json.gz');
 if (response.status === 404) {
  let bucket = 0;
  for (const character of key) bucket = (bucket * 31 + character.charCodeAt(0)) % 64;
  const aliases = await preparedJSON(await fetch('../prepared/entry-aliases-' + bucket + '.json.gz'));
  const canonical = aliases[key];
  if (typeof canonical !== 'string' || !/^[a-zA-Z0-9_-]+$/.test(canonical)) throw Error();
  response = await fetch('../prepared/entries/' + canonical + '.json.gz');
 }
 return preparedJSON(response);
}
async function show() {
 try {
  const word = await readEntry(id);
  article.replaceChildren();
  add(article, 'small', [word.dialect, word.pos].filter(Boolean).join(' · '));
  add(article, 'h1', word.term);
  document.title = word.term + ' · 毕兹学堂';
  add(article, 'h2', '释义');
  if (word.zh) add(article, 'p', word.zh);
  if (word.en) add(article, 'p', word.en).lang = 'en';
  const forms = Object.entries({
   '调号拼音': (word.notations?.ye || []).map(form => form.accent),
   '叶氏拼音': (word.notations?.ye || []).map(form => form.text),
   '国际音标': (word.notations?.ipa || []).map(form => '/' + form.text + '/'),
   '汉字谐音': (word.attestations || []).map(row => row.dictionarySource?.readingHanzi)
  });
  const list = add(article, 'dl', '');
  for (const [label, values] of forms) {
   const unique = [...new Set(values.filter(Boolean))];
   if (unique.length) { add(list, 'dt', label); add(list, 'dd', unique.join('、')); }
  }
  const records = (word.attestations || []).map(row =>
   [row.collection, row.locator, row.term, row.zh].filter(Boolean).join(' · '));
  if (records.length) {
   const details = add(article, 'details', '');
   add(details, 'summary', '查看出处');
   const sources = add(details, 'ul', '');
   for (const record of new Set(records)) add(sources, 'li', record);
  }
 } catch {
  article.replaceChildren();
  add(article, 'p', '词条暂时无法读取。');
  add(article, 'button', '重试').onclick = show;
 }
}
show();
