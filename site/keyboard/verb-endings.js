// The same suffix inventory and tone choices as the Android keyboard.
function createVerbEndings(data) {
  const byId=new Map(), byForm=new Map();
  for (const line of (data||'').split('\n')) {
    const row=line.split('\t');
    if (row.length<5) continue;
    const verb=row[3]==='1', weight=1+Number(row[4]||0);
    byId.set(row[0],verb);
    for (const form of new Set([row[1],row[2]])) {
      const counts=byForm.get(form)||[0,0]; counts[verb?1:0]+=weight; byForm.set(form,counts);
    }
  }
  const root=[
    ['liao','过了','',''],['lie','了','',''],['la','正在','',''],['bo','着','',''],
    ['hu','快要','',''],['mo','着、同时','r','mǒ'],['ji','完','',''],['duo','得、要','',''],
    ['da','没','',''],['xi','的、得','',''],['nie','的、还','',''],['niexi','的','',''],
    ['ci','……的东西','',''],['ma','……的人','',''],['zo','……的地方','',''],
    ['lu','去了','r','lǔ'],['ta','不想','x','tā']
  ];
  const nominal=new Set(['xi','nie','niexi','ci','ma','zo']);
  const modals=[['duohu','可以……了','duoxhur','duohu'],['tihu','该……了','tixhur','tihu'],['tiehu','该……了','tierhux','tiehu']];
  function confidence(form,ids) {
    const head=ids.trim().split(/\s+/).pop();
    if (head) return byId.get(head)?1:0;
    const counts=byForm.get(form);return counts?counts[1]/(counts[0]+counts[1]):0;
  }
  function convertedChain(word) {
    const suffix=word.slice(word.lastIndexOf('-')+1);
    if (!word.includes('-')) return '';
    if (['bola','boxlax','borlar'].includes(suffix)) return 'bo-la';
    if (['bolu','boxlur','borlur'].includes(suffix)) return 'bo-lu';
    for (const base of ['hu','la','lie','liao','bo'])
      if ([base,base+'x',base+'r'].includes(suffix)) return base;
    return '';
  }
  function options(chain,style,prefix,counts,host,certainty,learning) {
    let rows=root;
    if (chain) {
      const last=chain.split('-').pop();
      rows=nominal.has(last)||last==='mo'?[]:root.filter(row=>nominal.has(row[0]));
      if (chain==='bo') rows=[['la','过','',''],...rows];
      if (chain==='ji') rows=[['liao','了','',''],...rows];
    }
    const items=rows.map(row=>({row,modal:false}));
    if (prefix && !chain) items.push(...modals.map(row=>({row,modal:true})));
    const result=[];
    items.forEach(({row,modal},i)=>{
      const [base,gloss,fixed,marked]=row, ye=style===0;
      let spellings=modal?[row[ye?2:3]]:fixed?[ye?base+fixed:marked]:
        ye?(base==='niexi'?['niexxix','nierxir']:[base+'x',base+'r']):[base];
      const count=learning?(counts[host+'/'+chain+'/'+base]||0):0;
      for (const form of spellings) {
        if (!(base.startsWith(prefix)||form.startsWith(prefix)||modal&&('do'.startsWith(prefix)||('def'.startsWith(prefix)&&base!=='duohu')))) continue;
        result.push({base,form:'~'+form,short:gloss,score:(1/(1+i)+Math.log1p(count))*certainty+(prefix?(modal?4:2):0)});
      }
    });
    return result;
  }
  function separator(chain,ending){return chain==='bo'&&ending==='la'?'':ending==='mo'?' ':'-'}
  return {confidence,convertedChain,options,separator};
}
