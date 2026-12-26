// Offline design controls. No wallet connection, storage, submission or network calls.
(() => {
 const d=document,root=d.documentElement,qs=new URLSearchParams(location.search)
 if(['light','dark'].includes(qs.get('theme')))root.dataset.theme=qs.get('theme')
 const matches=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches
 d.addEventListener('click',ev=>{
  const t=ev.target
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
  if(to){ev.preventDefault();location.href=to.dataset.destination;return}
  const ctrl=t.closest('[data-act],button,a[data-preview-label]')
  if(ctrl&&ctrl.closest('.wl')&&!ctrl.closest('a[href]')&&!ctrl.closest('#p29-wallet-root,#p29-suite-root,#p29-personalize,#p29-cart-live,.p29-btn,[data-p29-copy],[data-p29-add],[data-p29-add-pack],[data-p29-switch-wallet]')){
   ev.preventDefault()
   const holder=ctrl.closest('.w-row'),track=holder?.querySelector('.w-row__track')
   if(track&&/next|prev|slide|ahead|back|scroll/i.test(ctrl.dataset.act||'')){track.scrollBy({left:/prev|back/i.test(ctrl.dataset.act+' '+ctrl.dataset.a)?-288:288,behavior:'smooth'});return}
   const dialog=d.querySelector('#review48')
   if(dialog){dialog.querySelector('strong').textContent=ctrl.getAttribute('aria-label')||ctrl.textContent.trim().slice(0,70)||'Demo preview';dialog.showModal()}
  }
 })
 d.addEventListener('input',ev=>{
  const input=ev.target,box=input.closest('.lev48')
  if(!box)return
  if(input.type==='range')box.querySelector('output').textContent=input.value+'×'
  if(input.hasAttribute('data-cross'))box.querySelector('summary span').textContent=input.checked?'Cross':'Isolated'
 })
 d.addEventListener('keydown',e=>{
  if(e.key==='Escape')d.querySelectorAll('.pick48[open]').forEach(x=>{x.open=false;x.querySelector('summary').focus()})
 })
 d.addEventListener('submit',e=>{if(e.target.method!=='dialog'){e.preventDefault();if(e.target.querySelector('input[type=search]'))location.href='../search/'+(innerWidth<720?'phone':'desktop')+'.html'}})
})()

