// Development adapter for openTujiaCore(data, createBizicSession).
function createBizicSession({api,dict,withBuffers,readString},ipa=''){
  if(!api.tji_session_open)throw Error('Build the WASM reactor with --session');
  const valid=value=>typeof value==='string'&&!value.includes('\0');
  if(!valid(ipa))throw TypeError('Invalid IPA table');
  let handle=withBuffers([ipa],([s])=>api.tji_session_open(dict,s.addr));
  if(!handle)throw Error('Cannot open Bizic session');
  let menu=[];
  const outputs=['ye','marked','ipa','directIpa'];
  const intents=['mixed','lookup','reverse','handwritten','next','completion','syllable','ipaPrefix','nextGlyph','handwritingSuggestions'];
  function beginRequest(validInput){
    menu=[];
    // Local validation can bypass native query/reset. Never let a later
    // Tab bring back the previous physical composition in that case.
    if(handle&&!validInput)api.tji_session_ipa_key(handle,27);
    return !!handle&&validInput;
  }
  function snapshot(json){
    menu=JSON.parse(readString(json)).map(Object.freeze);
    return menu.slice();
  }
  return {
    personalOrder(counts){
      if(!handle||!counts.length)return [];
      const values=new Int32Array(counts);
      return withBuffers([new Uint8Array(values.buffer)],([s])=>{
        const length=api.tji_rank_personal(s.addr,values.length);
        return Array.from(new Int32Array(api.memory.buffer,s.addr,length));
      });
    },
    setInputPolicy({allowReverse=true,preferSpelling=false}={}){
      menu=[];
      if(handle)api.tji_session_set_input_policy(handle,+allowReverse,+preferSpelling);
    },
    ipaKey(key){
      if(!handle||typeof key!=='string')return null;
      const special={Backspace:8,Tab:9,ArrowUp:-1,ArrowDown:-2,Escape:27};
      const code=Object.hasOwn(special,key)?special[key]:key.length===1?key.charCodeAt(0):0;
      const json=api.tji_session_ipa_key(handle,code);
      if(!json)return null;
      const items=snapshot(json);
      return {items,selected:items[api.tji_session_ipa_index(handle)]};
    },
    query(input,{mode=0,output='marked',intent='mixed',chineseInput=0,
      handwritten=false,caret=-1,dialects=3,includeExtensions=true,learn=false}={}){
      if(!beginRequest(valid(input)&&Number.isInteger(caret)&&caret>=-1&&caret<=input.length))return [];
      const json=withBuffers([input],([s])=>api.tji_session_query(handle,s.addr,mode,
        outputs.indexOf(output),intents.indexOf(intent),chineseInput,+handwritten,
        caret,dialects,+includeExtensions,+learn));
      if(!json)return [];
      return snapshot(json);
    },
    commit(choice){
      // Callers may sort or filter the menu. Never use its new index or displayed text.
      const index=menu.indexOf(choice);
      if(index<0||!api.tji_session_commit(handle,index))return false;
      menu=[];
      return true;
    },
    get history(){return handle?readString(api.tji_session_history(handle)):''},
    reset(history=''){
      return beginRequest(valid(history))&&withBuffers([history],([h])=>!!api.tji_session_reset(handle,h.addr));
    },
    addPhrase(key,text){
      return beginRequest(valid(key)&&valid(text))&&withBuffers([key,text],([k,t])=>
        !!api.tji_session_add_phrase(handle,k.addr,t.addr));
    },
    close(){
      if(handle)api.tji_session_close(handle);
      menu=[];handle=0;
    }
  };
}

// Isolated development copy of the website. The editor still owns its cursor,
// undo and persistent history, so import the actual ID history on each lookup.
function openSessionKeyboard(data) {
  const engine=openTujiaCore(data,createBizicSession);
  const session=engine.openSession();
  function query(input,mode,style,intent,history='',handwritten=false,chineseInput=0){
    if(!session.reset(history))return [];
    return session.query(input,{mode,output:style===1?'marked':'ye',intent,handwritten,chineseInput})
      .map(c=>({
        form:c.text,meaning:c.meaning,short:(c.phraseGloss||c.shortMeaning)+(c.composed?'‹组›':'')+
          (c.phraseGloss&&c.source==='suffix'?' · '+c.shortMeaning:''),
        ids:c.lexemeIds,sound:c.lastSyllable,hanSenseId:c.hanSenseId,kind:c.kind,
        syllable:c.syllableOnly,loan:c.plainHanLoan,length:c.consumed,
        ranges:c.joinedHanRanges,sessionChoice:c
      }));
  }
  // The editor may query predictions while a physical key sequence is
  // active. Isolate that draft, sharing the same WASM instance and Lexicon.
  let physical;
  return {...engine,
    ipaKey:key=>(physical??=engine.openSession()).ipaKey(key),
    rankPersonal:rows=>session.personalOrder(rows.map(row=>row.count)).map(i=>rows[i]),
    lookup:(input,mode,style)=>query(input,mode,style,'lookup'),
    nextWords:(ids,mode,style)=>query('',mode,style,'next',ids),
    nextSounds:(sound,mode,style)=>query(sound,mode,style,'syllable'),
    spellingCompletions:(prefix,ids,mode,style)=>query(prefix,mode,style,'completion',ids),
    handwrittenWords:(input,mode,style)=>query(input,mode,style,'handwritten'),
    completions:(input,mode,style)=>query(input,mode,style,'handwritingSuggestions'),
    reverseChinese:(input,mode,style,...rest)=>query(input,mode,style,'reverse',...rest)
  };
}
