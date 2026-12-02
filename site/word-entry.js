/* Notes and translations travel with the selected entry. */
'use strict';
function wordEntryToneVariantsHTML(w){
 if(!w.lexicalToneVariants)return '';
 const labels={underlying:'底层词形',surface:'表层变体',recorded:'记音变体'};
 const rows=Object.entries(w.lexicalToneVariants).map(([role,forms])=>{
  const text=forms.map(form=>E(spellingDisplay==='accent'?yeToAccent(form):form)).join(' · ');
  return `<div><strong>${labels[role]}</strong> <span lang="tji" data-script="transliteration">${text}</span></div>`;
 }).join('');
 return `<div class="word-tone-variants tiny">${rows}</div>`;
}
function wordEntryExamplesHTML(w){
 const items=(w.examples||[]).map(example=>{
  const forms=example.forms.filter(form=>form.ye||form.originalYe);
  if(!forms.length)return '';
  const readings=forms.map(form=>{
   const text=form.ye||form.originalYe;
   return `<p lang="tji" data-script="transliteration" data-ui-content>${E(spellingDisplay==='accent'?yeToAccent(text):text)}</p>`;
  }).join('');
  const originals=forms.filter(form=>form.boundaryReview&&form.originalYe&&form.originalYe!==form.ye);
  const source=originals.length?`<details class="word-example-original"><summary>原记音</summary>${originals.map(form=>`<p lang="tji" data-script="transliteration" data-ui-content>${E(form.originalYe)}</p>`).join('')}</details>`:'';
  return `<li>${readings}${example.zh?`<p lang="zh" class="word-example-meaning" data-ui-content>${E(example.zh)}</p>`:''}${source}</li>`;
 }).join('');
 return items?`<section class="word-entry-examples"><h3>例句</h3><ul role="list">${items}</ul></section>`:'';
}
function wordEntryNotesHTML(w){
 if(!w._entryNotes)return typeof editorialNotesHTML==='function'?editorialNotesHTML(w):'';
 const notes=w._entryNotes;if(!notes.length)return '';
 return `<section class="editorial-notes"><h3>编者注</h3>${notes.map(n=>`<p>${n.kind?`<strong>${E(n.kind)}</strong>　`:''}${E(n.text)}</p>${n.literalMeaning?`<p>字面义：${E(n.literalMeaning)}</p>`:''}${n.originalMeaning?`<p>来源释义：${E(n.originalMeaning)}</p>`:''}`).join('')}</section>`;
}
