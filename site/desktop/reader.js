/* Pages-only views of existing records. Never mutate the ranked list, a source or a word. */
'use strict';
(()=>{
 const screen=matchMedia(document.querySelector('link[href*="desktop/theme.css"]').media);
 const labels=(zh,en)=>`<span data-ui-english="${E(en)}">${E(zh)}</span>`;
 const kinds=['longshan','wanmipo','yangchao','south'];
 const dialects=['龙山','保靖碗米坡','保靖阳朝','南部'];
 const points=['龙山福石','保靖沙沙','保靖厦','泸溪潭溪'];
 const locations=['Longshan Fushi','Baojing Shasha','Baojing Xia','Luxi Tanxi'];
 function badges(w){
  const codes=typeof ENTRY_VARIETIES!=='undefined'&&ENTRY_VARIETIES[w.id];
  if(!codes?.length)return wordVarietyPill(w);
  return '<span class="localities">'+codes.map((p,i)=>{
   const prefix=i&&((p===3)===(codes[i-1]===3))?'':p===3?'南部•':'北部•';
   const region=prefix?(p===3?'Southern · ':'Northern · '):'';
   return `<span class="pill variety-pill variety-${kinds[p]}" data-ui-english="${region+locations[p]}">${prefix+points[p]}</span>`;
  }).join(' ')+'</span>';
 }
 function matchesPoint(w){
  const codes=typeof ENTRY_VARIETIES!=='undefined'&&ENTRY_VARIETIES[w.id];
  return !!codes && codes.some(p=>dialects[p]===state.dialect||state.dialect==='北部'&&p!==3);
 }

 // Assign each ID once, before pagination. An English substring never displaces
 // an exact Tujia spelling. For a tied match, show one headword per locality first.
 function groupResults(items){
  const query=wordQuery(),groups=new Map();
  const langs=state.searchLanguage?[state.searchLanguage]:['tujia',...(/\p{Script=Han}/u.test(query.raw)?['zh']:[]),...(query.tokens.length?['en']:[])];
  for(const w of items){
   let lang=langs[0],score=0;
   for(const l of langs){
    const n=wordSearchScore(w,l);
    if(n>score){lang=l;score=n}
   }
   const exact=score===100,form=lang==='tujia',q=state.q.trim();
   const key=lang+(exact?'exact':form&&score===80?'part':'other');
   if(!groups.has(key)){
    const title=form?(exact?['完整词形','Whole forms']:score===80?['词中匹配','Matching syllables']:['其他词形','Other forms'])
     :lang==='en'?(exact?['英语释义','English meanings']:['英语释义中含“'+q+'”','English meanings containing “'+q+'”'])
     :exact?['释义匹配','Matching meanings']:['含“'+q+'”的词条','Entries containing “'+q+'”'];
    groups.set(key,{title,rows:[],score,form,exact});
   }
   const point=kinds.indexOf(wordVarietyInfo(w).kind);
   const tone=form&&query.hasTone&&wordToneMatches(w,indexedWord(w),query.toneParts,query.quoted);
   const accent=w._display?.accent?.[0]?.text||'';
   const gloss=(lang==='en'?w.en:w.zh)||'';
   const index=gloss.split(/[;；/／]/).findIndex(s=>normalize(s)===query.normal);
   const trust=Math.min(8,w.sourceIds?.length||0);
   const short=accent&&(accent.normalize('NFD').match(/[\u0300\u0301\u0304\u030c]/g)||[]).length<=1;
   const weight=trust*1.6+(index===0?6:index>0&&index<3?3:index>0?1:0)-(w._loan?.scope==='whole'?5:0)
    +(accent&&!/[()（）,， ]/.test(accent)?(short&&lang==='zh'?8:3):-3);
   groups.get(key).rows.push({w,score,tone,point,weight,index,accent});
  }
  const ordered=[...groups.values()].sort((a,b)=>b.score-a.score||Number(b.form)-Number(a.form));
  for(const {rows,exact,form} of ordered){
   rows.sort((a,b)=>Number(b.tone)-Number(a.tone)||b.score-a.score||(exact?b.weight-a.weight:0));
   if(!exact)continue;
   const seen=new Map();
   for(const r of rows){
    if(form){
     const k=r.point+'/'+r.accent;
     if(!seen.has(k))seen.set(k,seen.size);
     r.cluster=seen.get(k);
    }else if(!seen.has(r.point)&&(r.index===0||r.weight>=12)){
     r.lead=true;seen.set(r.point,true);
    }
   }
   rows.sort((a,b)=>form?Number(b.tone)-Number(a.tone)||a.point-b.point||a.cluster-b.cluster
    :Number(!!b.lead)-Number(!!a.lead)||(a.lead&&b.lead?a.point-b.point:0));
  }
  return (start,size)=>{
   let offset=0,html='';
   for(const {rows,title} of ordered){
    const visible=rows.slice(Math.max(0,start-offset),Math.max(0,start+size-offset));
    if(visible.length)html+=`<h2 class="match-heading">${labels(...title)} <small>${rows.length}</small></h2>`+wordTable(visible.map(r=>r.w));
    offset+=rows.length;
    if(offset>=start+size)break;
   }
   return html;
  };
 }

 function focusedGloss(parts){
  const q=normalize(state.q.trim());
  return parts.find(z=>normalize(z)===q)||parts[0]||'';
 }
 function cardGloss(w,parts){
  const hit=focusedGloss(parts),others=parts.filter(z=>z!==hit);
  const text=[hit,...others.slice(0,2)].join('、')+(others.length>2?'…':'');
  const english=document.documentElement.lang==='en'||state.searchLanguage==='en'||(!state.searchLanguage&&state.q&&wordSearchScore(w,'en')>wordSearchScore(w,'tujia'));
  return E(text)+(w.en&&(!text||english)?`<span class="${text?'tiny ':''}word-card-english" lang="en">${E(w.en)}</span>`:'');
 }
 function definition(w,glosses,metadata){
  const hit=focusedGloss(glosses),rest=glosses.filter(s=>s!==hit);
  const linked=w.senses?.find(s=>s.en&&chineseGlossItems(s.zh||'').includes(hit));
  const en=linked?.en||(hit===glosses[0]?w.en:'');
  const short=en?.split(/[;；]/)[0];
  const more=rest.length?`<p class="sub other-glosses" data-ui-content>${E(rest.slice(0,5).join('、'))}${rest.length>5?'…':''}</p>`:'';
  return `<div class="entry-gloss"><h2 data-ui-content>${E(hit)}</h2>${short&&short!==hit?`<span lang="en" class="word-detail-english" data-ui-content>${E(short)}</span>`:''}
   ${metadata?`<div class="word-metadata">${metadata}</div>`:''}</div>${more}`;
 }
 function meanings(w,glosses){
  if(glosses.length<2&&!/[;；]/.test(w.en||''))return '';
  const full=w.en&&w.en!==w.zh?`<p lang="en" data-ui-content>${E(w.en)}</p>`:'';
  return `<details class="all-meanings"><summary>${labels('全部释义','All meanings')} <small>${glosses.length}</small></summary>
   <p data-ui-content>${E(glosses.join('；'))}</p>${full}</details>`;
 }
 function examples(w){
  const records=new Map((w.attestations||[]).map(a=>[a.id,a]));
  const book='129i49OLgzuSONFwWnK20mUjMJ5vH86FF';
  const q=/\p{Script=Han}/u.test(state.q)?state.q.trim():'';
  const first=focusedGloss(chineseGlossItems(w.zh||''));
  const rows=[];
  for(const ex of w.examples||[]){
   const att=records.get(ex.id?.replace(/-ex-\d+$/,''));
   const source=canonicalSource(ex.source||att?.source||(ex.id?.startsWith('han-tujia-')?book:w.source));
   const citation=entryCitations[source]?.[2]||S[source]?.title||'';
   const text=exampleChinese(ex.zh||'');
   const weight=q&&text.includes(q)?2:first&&(text.includes(first)||att?.zh===first)?1:0;
   const forms=exampleFormsHTML(ex);
   if(!forms)continue;
   const display=q?text.split(q).map(E).join('<mark>'+E(q)+'</mark>'):E(text);
   const pageLabel=ex.page?labels('第 '+ex.page+' 页','p. '+ex.page):'';
   // Shared-entry payloads carry source titles only. The printed dictionary
   // scan is a different Drive file from its searchable transcription.
   const url=S[source]?.originalBook||(source===book?'https://drive.google.com/file/d/1GzYirwm4E_uQ1-SJ1w1ACDvHQ1ec56m8/view':'');
   const page=url&&ex.pdfPage&&/^https?:/.test(url)?`<a href="${E(url)}#page=${encodeURIComponent(ex.pdfPage)}" target="_blank" rel="noopener">${pageLabel}</a>`:pageLabel;
   const quiet=source===book&&!!page;
   rows.push({source,quiet,weight,html:`<li><div>${forms}</div><span class="word-example-meaning" lang="zh" data-ui-content>${display}</span>
    <small class="example-page${quiet?' on-demand':''}" title="${E(citation)}">${source===book?'':E(citation)} ${page}</small></li>`});
  }
  if(!rows.length)return '';
  rows.sort((a,b)=>b.weight-a.weight);
  const all=rows.every(r=>r.source===book),n=rows.length>6?4:rows.length;
  const toggle=rows.some(r=>r.quiet)?`<button type="button" data-pages aria-pressed="false">${all?'《汉土家语词典》':labels('页码','Pages')}</button>`:'';
  const list=items=>'<ul role="list">'+items.map(r=>r.html).join('')+'</ul>';
  return `<section class="word-entry-examples"><div class="example-title"><h3>${labels('词例','Examples')} <small>${rows.length}</small></h3>${toggle}</div>
   ${list(rows.slice(0,n))}${n<rows.length?`<details class="extended"><summary>${labels('再看 '+(rows.length-n)+' 条','More examples ('+(rows.length-n)+')')}</summary>${list(rows.slice(n))}</details>`:''}</section>`;
 }

 function evidence(w,variants,sources,count){
  // Only explicit attestation IDs establish the link. Keep unlinked source
  // forms available in the full, unabridged source view.
  const index=new Map((w.attestations||[]).map(a=>[a.id,a]));
  const rows=(w.notations?.ipa||[]).map(n=>{
   const forms=new Map();
   for(const key of n.attestationIds||[]){
    const a=index.get(key);
    if(!a)continue;
    const id=canonicalSource(a.source),entry=entryCitations[id],title=S[id]?.title||id;
    const name=entry?labels(entry[0],entry[1]):E(title);
    const text=[a.term,a.originalIPA&&a.originalIPA!==a.term?'/'+a.originalIPA+'/':''].filter(Boolean).join(' ');
    forms.set(id+'\n'+text,`<div>${name} <span lang="tji" data-ui-content>${E(text)}</span></div>`);
   }
   const method=n.method==='derived'?labels('推导','Derived'):n.method==='editorial-correction'?labels('校订','Edited'):'';
   return `<div class="by-reading"><div>${ipaReadingHTML(n.text)} <small>${method}</small></div><div>${[...forms.values()].join('')||labels('未关联出处','No linked source')}</div></div>`;
  });
  if(!rows.length&&!sources)return variants;
  const modes=rows.length&&sources?`<div class="record-modes"><button data-order="ipa" aria-pressed="true">${labels('按记音','By reading')}</button><button data-order="source" aria-pressed="false">${labels('按出处','By source')}</button></div>`:'';
  const info=[rows.length&&labels(rows.length+' 种记音','Readings '+rows.length),count&&labels(count+' 个出处','Sources '+count)].filter(Boolean).join(' · ');
  return `<details class="entry-sources reading-evidence"><summary>${labels('记音与出处','Readings and sources')} <small>${info}</small></summary>
   ${variants}${modes}<div data-records="ipa">${rows.join('')}</div><div data-records="source" ${rows.length?'hidden':''}>${sources}</div></details>`;
 }

 document.addEventListener('click',e=>{
  const btn=e.target.closest('.reading-evidence [data-order],.word-entry-examples [data-pages]');
  if(!btn||!screen.matches)return;
  if(btn.hasAttribute('data-pages'))btn.setAttribute('aria-pressed',String(btn.getAttribute('aria-pressed')!=='true'));
  else{
   const panel=btn.closest('.reading-evidence');
   if(!panel)return;
   for(const b of panel.querySelectorAll('[data-order]'))b.setAttribute('aria-pressed',String(b===btn));
   for(const p of panel.querySelectorAll('[data-records]'))p.hidden=p.dataset.records!==btn.dataset.order;
  }
 });
 // The input editor lives inside a narrower same-origin frame. The parent
 // viewport determines its palette when embedded, even on a wide phone in landscape.
 function themeFrame(frame){
  const sheet=frame?.contentDocument?.querySelector('link[href*="desktop/theme.css"]');
  if(sheet)sheet.media=screen.matches?'screen':'not all';
 }
 document.addEventListener('load',e=>{
  if(e.target.matches?.('iframe.keyboard-frame'))themeFrame(e.target);
 },true);
 function sync(){
  window.desktopReader=screen.matches?{groupResults,badges,matchesPoint,cardGloss,definition,meanings,examples,evidence}:null;
  themeFrame(document.querySelector('.keyboard-frame'));
 }
 sync();
 screen.addEventListener('change',()=>{
  sync();
  if(typeof W==='undefined'||!W)return;
  if(document.body.hasAttribute('data-entry-page')){renderSharedEntry();return}
  if(!window.fastReady||SitePages.pending)return;
  if(state.view==='words'&&document.querySelector('#word-results')){refreshWordResults();window.tasteRefresh?.()}
  if(W[currentDetail]?.attestations&&$('#detail').open){
   $('#detail-body').innerHTML=wordDetail(W[currentDetail]);
   window.TujiaUI.refresh();
  }
 });
})();
