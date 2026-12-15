
// Staged Session keyboard only. Ordinary chart/ASCII input keeps its numeric
// candidate keys. In direct mode 1–5 are tones, Tab and arrows select IPA.
;(() => {
  const toggle=document.createElement('input'), label=document.createElement('label');
  toggle.type='checkbox';
  toggle.id='ipa-physical';
  label.append(toggle,'实体键盘直打');
  const shortcuts=document.getElementById('ipa-shortcuts');
  shortcuts.closest('.ipa-toolbar').append(label);
  let shown='';
  function reset(){
    if(shown)core.ipaKey('Escape');
    shown='';
  }
  toggle.onchange=()=>{
    if(toggle.checked && shortcuts.checked)shortcuts.click();
    reset();
    draft.focus({preventScroll:true});
  };
  shortcuts.addEventListener('change',()=>{if(shortcuts.checked)toggle.checked=false;reset()});
  // Discard raw keys after any outside edit, mode change or pointer gesture.
  window.addEventListener('pointerdown',reset,true);
  draft.addEventListener('input',reset);
  window.addEventListener('keydown',event=>{
    if(!toggle.checked || !core || mode!==3 || event.defaultPrevented ||
       (event.target!==draft && event.target!==output) || event.isComposing ||
       event.ctrlKey || event.metaKey || event.altKey || reading.open || demoActive){
      reset();return;
    }
    if(event.key==='Shift')return;
    if(draft.value!==shown || draft.selectionStart!==shown.length || draft.selectionEnd!==shown.length){
      reset();return;
    }
    const key=event.key==='Tab' && event.shiftKey?'ArrowUp':event.key;
    if(!shown && key.length!==1)return;
    const state=core.ipaKey(key);
    if(!state){reset();return;}
    event.preventDefault();
    event.stopPropagation();
    shown=state.selected?.text||'';
    change(shown);
    draft.focus({preventScroll:true});
    draft.setSelectionRange(shown.length,shown.length);
  },true);
})();
