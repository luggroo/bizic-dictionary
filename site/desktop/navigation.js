// Build the dropdown from the current labels, links and spelling preference.
(()=>{
 const nav=document.querySelector('body>aside>nav');
 if(!nav)return;
 const items=Array.from(nav.querySelectorAll(':scope>button,:scope>a'));
 // Include the directory before page-loader saves the home or its template.
 const metrics=(document.querySelector('#site-home-content')?.content||document).querySelector('.metrics');
 if(metrics){
  const directory=document.createElement('div');
  directory.className='directory';
  for(const item of items.slice(1)){
   const link=item.cloneNode(true);
   if(link.dataset.view){
    const small=document.createElement('small');
    small.lang='tji';
    small.className='tujia-ui';
    small.dataset.uiTujia=link.dataset.view;
    link.querySelector('span').append(small);
   }
   directory.append(link);
  }
  metrics.after(directory);
 }
 const menu=document.createElement('details');
 menu.className='sections';
 menu.innerHTML='<summary><span data-ui-english="Sections" data-zh="全部栏目" data-en="Sections">全部栏目</span></summary><div></div>';
 const list=menu.lastElementChild;
 const close=()=>{menu.open=false};
 menu.ontoggle=()=>{
  list.replaceChildren(...(menu.open?items.map(item=>item.cloneNode(true)):[]));
 };
 nav.append(menu);
 document.addEventListener('click',e=>{
  if(menu.open&&!menu.firstElementChild.contains(e.target))close();
 },true);
 document.addEventListener('keydown',e=>{
  if(menu.open&&e.key==='Escape'){close();menu.firstElementChild.focus()}
 });
 addEventListener('popstate',close);
 matchMedia('(max-width:900px)').addEventListener('change',close);
})();
