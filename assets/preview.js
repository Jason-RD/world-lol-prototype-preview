// Offline design controls. Interactive controls are handled by pass29.js.
(() => {
 const d=document,root=d.documentElement,qs=new URLSearchParams(location.search)
 if(['light','dark'].includes(qs.get('theme')))root.dataset.theme=qs.get('theme')
 const matches=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches
 d.addEventListener('click',ev=>{
  const t=ev.target
  const backBtn=t.closest('[data-act="focusBack"]');if(backBtn){ev.preventDefault();if(history.length>1){history.back()}else{location.href='../home/'+(innerWidth<720?'phone':'desktop')+'.html'}return}
  const theme=t.closest('[data-theme-toggle],[data-act="theme"],[data-act="prefs.theme"]')
  if(theme){root.dataset.theme=theme.dataset.a|| (matches()?'light':'dark');return}
  const horizon=t.closest('[data-horizon]')
  if(horizon){
   const graph=t.closest('.graph48')
   graph.dataset.swing=horizon.dataset.horizon
   graph.querySelectorAll('[data-horizon]').forEach(b=>b.setAttribute('aria-pressed',String(b===horizon)))
   return
  }
  d.querySelectorAll('.pick48[open]').forEach(node=>{if(!node.contains(t))node.open=false})
  const to=t.closest('[data-destination]')
  if(to&&!to.closest('[data-act="addUsd"],[data-act="add"],[data-act="pt.buy"],[data-act="pt.copy"],[data-act="coin.add"],[data-act="direct"],[data-act="intel.copy3"]')){ev.preventDefault();location.href=to.dataset.destination;return}
  const ctrl=t.closest('[data-act],button,a[data-preview-label]')
  const handledByPass29 = ctrl && (
    ctrl.closest('a[href]') ||
    ctrl.closest('#p29-wallet-root,#p29-suite-root,#p29-deep-suite,#p29-personalize,#p29-home-bar,#p29-cart-live,#p33-perps-controls,#p38-portfolio-root,.p29-btn,.p33-trade-seg,.p33-held-bar,.p34-risk-modal,.p34-perps-header,.p34-phone-nav,.p38-pt-seg,.p38-sim') ||
    ctrl.matches('[data-p29-copy],[data-p29-add],[data-p29-add-pack],[data-p29-switch-wallet],[data-p29-open-personas],[data-p33-sell],[data-p33-side],[data-p33-submit-demo-order],[data-p33-expand-map],[data-act="add"],[data-act="addUsd"],[data-act="coin.add"],[data-act="direct"],[data-act="pt.buy"],[data-act="intel.copy3"],[data-act="pt.copy"],[data-act="pt.amt"],[data-act="pt.usd"],[data-act="coin.amt"],[data-act="coin.span"],[data-act="span"],[data-span],[data-act="amt"],[data-amt],[data-p38-sim],[data-p38-pt-side],[data-p38-pt-sell]')
  );
  if(ctrl&&ctrl.closest('.wl')&&!handledByPass29){
   ev.preventDefault()
   const holder=ctrl.closest('.w-aisles,.w-track-wrap,.w-row'),track=holder?.querySelector('[data-slide],.w-row__track')
   if(track&&/next|prev|slide|ahead|back|scroll/i.test(ctrl.dataset.act||'')){track.scrollBy({left:(/prev|back|-1/i.test(ctrl.dataset.act+' '+ctrl.dataset.a)?-.85:.85)*track.clientWidth,behavior:'smooth'});return}
   if(ctrl.dataset.act==='find.clear'){const q=d.querySelector('input[type=search]');if(q){q.value='';q.focus()}return}
   if(ctrl.dataset.act==='keep.clear'){(ctrl.closest('section')||ctrl).remove();return}
   if(ctrl.dataset.act==='intel.expand'){const body=d.getElementById(ctrl.getAttribute('aria-controls')),open=ctrl.getAttribute('aria-expanded')!=='true';ctrl.setAttribute('aria-expanded',String(open));if(body)body.hidden=!open;return}
   if(ctrl.dataset.act==='intel.address'){navigator.clipboard?.writeText(ctrl.firstChild.textContent.trim()).catch(()=>{});ctrl.lastChild.textContent=' Copied';return}
   const dialog=d.querySelector('#review48')
   if(dialog){dialog.querySelector('strong').textContent=ctrl.getAttribute('aria-label')||ctrl.textContent.trim().slice(0,70)||'Demo preview';dialog.showModal()}
  }
 })
 d.addEventListener('scroll',ev=>{
  const s=ev.target;if(!s.dataset?.slide)return
  const t=s.scrollWidth-s.clientWidth;s.parentElement.dataset.at=t<8?'fit':s.scrollLeft<8?'start':s.scrollLeft>t-8?'end':'mid'
 },{capture:true,passive:true})
 d.addEventListener('input',ev=>{
  const input=ev.target,box=input.closest('.lev48')
  if(!box)return
  if(input.type==='range'){if(input.disabled||input.readOnly||input.dataset.p388Readonly==='1'||location.pathname.includes('/partial-stop/'))return;box.querySelector('output').textContent=input.value+'×'}
  if(input.hasAttribute('data-cross'))box.querySelector('summary span').textContent=input.checked?'Cross':'Isolated'
 })
 d.addEventListener('keydown',e=>{
  if(e.key==='Escape')d.querySelectorAll('.pick48[open]').forEach(x=>{x.open=false;x.querySelector('summary').focus()})
 })
 d.addEventListener('submit',e=>{
  if(e.target.method!=='dialog'){
   e.preventDefault()
   const inp=e.target.querySelector('input[type=search],input[name=q]')
   if(inp){
    const q=(inp.value||'').trim()
    const vf=(innerWidth<720?'phone':'desktop')+'.html';if(q&&(/,/.test(q)||/\b[a-z]{2,10}\s+\$?\d+/i.test(q))){location.href='../home/'+vf+'?list='+encodeURIComponent(q)+'#/search'}else{location.href='../search/'+vf+(q?'?q='+encodeURIComponent(q):'')}
   }
  }
 })
})()
