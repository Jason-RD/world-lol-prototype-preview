// Guest Home progressively activates on first intent. Preserve the triggering
// action and search input while the application loads. Existing carts, themes,
// deep links and personalized visits boot immediately.
(()=>{
  const entries=["marks.js","data/coins.js","data/lines-0.js","data/facts.js","data/rooms.js","js/formula.js","js/core.js"];
  let loading,complete=false, pending=[],input='',focus=false,enter=false;
  const win=window, d=document;
  d.body.dataset.page='home';
  function activate(){
    if(loading)return loading;
    d.documentElement.dataset.wait='1';
    loading=Promise.all(entries.map(path=>new Promise((resolve,reject)=>{
      const el=d.createElement('script');
      el.async=false;el.src=path;el.onload=resolve;el.onerror=reject;
      d.head.append(el);
    }))).then(async()=>{
      await W.need('js/shop');
      // The complete stylesheet has loaded before the shop renders.
      d.getElementById('guest-style')?.remove();
      if(!location.hash||location.hash==='#/')W.draw(true);
      complete=true;
      events.abort();
      delete d.documentElement.dataset.wait;
      for(const [name,arg,el] of pending)await W.run(name,arg,el.isConnected?el:d.body);
      if(focus&&!location.hash.replace(/^#\/?$/,'')){
        const field=d.getElementById('find');
        field.focus();field.value=input;
        if(input)field.dispatchEvent(new Event('input',{bubbles:true}));
        if(enter)field.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}));
      }
    }).catch(()=>{
      delete d.documentElement.dataset.wait;
      const msg=d.createElement('div');
      msg.setAttribute('role','alert');
      msg.innerHTML='Demo could not finish loading. <a href="index.html">Reopen the store</a>';
      d.getElementById('main').prepend(msg);
    });
    return loading;
  }
  const events=new AbortController();
  const on=(type,fn)=>win.addEventListener(type,fn,{signal:events.signal,capture:true});
  for(const event of ['wheel','touchmove','scroll','hashchange'])on(event,activate);
  on('focusin',e=>{if(e.target.id==='find'){focus=true;activate()}});
  on('input',e=>{if(e.target.id==='find'&&!complete)input=e.target.value});
  on('keydown',e=>{
    if(e.target.id==='find'&&e.key==='Enter'&&!win.W){enter=true;e.preventDefault()}
    if(e.key==='/'&&!win.W&&e.target.id!=='find'){e.preventDefault();focus=true}
    activate();
  });
  on('click',e=>{
    if(complete||win.W)return;
    const el=e.target.closest('[data-act]');
    if(el){
      e.stopImmediatePropagation();e.preventDefault();
      pending.push([el.dataset.act,el.dataset.a,el]);
    }
    activate();
  });
  on('change',e=>{
    if(win.W)return;
    if(e.target.dataset.on)pending.push([e.target.dataset.on,e.target.value,e.target]);
    activate();
  });
  let saved=false;
  try{
    const s=JSON.parse(localStorage.getItem('world-lol-demo-r4')||'null');
    saved=!!s;
    if(s?.theme)d.documentElement.dataset.theme=s.theme;
  }catch{}
  if(saved||location.hash.length>2){
    d.documentElement.dataset.away='1';
    activate();
  }
})();
