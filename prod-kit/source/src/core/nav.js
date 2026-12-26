// A page has its own anchor, rail offsets and filters. A modal takes one
// additional history entry. Browser Back consumes it before leaving the page.
import {S,ACT,AFTER,goTo,draw,run,visit} from './state.js'
import {pauseToast} from './cart.js'
import {logUX} from './config.js'
export function attach(){
 const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s))
 const key=()=>Math.random().toString(36).slice(2)
 let id=key(), base=location.hash, next=null, restoring=false,closing=false, epoch=0
 const memory=new Map(),port=()=>document.body.hasAttribute('data-docked')?$('.wl'):document.scrollingElement
 history.replaceState({id},'')
 const anchors=()=>all('#main .w-row[data-k], #main [data-is=pulse], #main .s-cat')
 const name=a=>a.dataset.k||a.className
 function snapshot(){
  const a=!['coin','ptok','wallet'].includes(S.route.name)&&anchors().find(n=>n.getBoundingClientRect().bottom>65)
  const rails={}
  for(const [i,e] of all('#main [data-slide],#main .p-picks,#main .s-home').entries())if(e.scrollWidth>e.clientWidth)rails[(e.closest('.w-row')?.dataset.k||'x'+i)]=e.scrollLeft
  return {top:port().scrollTop,anchor:a&&[name(a),a.getBoundingClientRect().top],rails,find:S.find&&{...S.find},filters:structuredClone({times:S.times,market:S.market,lens:S.lens,display:S.display,ptFilter:S.ptFilter,ptSpan:S.ptSpan})}
 }
 function restore(m,token){
  if(!m||token!==epoch)return
  const a=m.anchor&&anchors().find(e=>name(e)===m.anchor[0])
  const p=port();p.scrollTop=a?p.scrollTop+a.getBoundingClientRect().top-m.anchor[1]:m.top
  for(const [i,e] of all('#main [data-slide],#main .p-picks,#main .s-home').entries()){
   const x=m.rails[e.closest('.w-row')?.dataset.k||'x'+i]
   if(x!=null)e.scrollTo({left:x,behavior:'instant'})
  }
 }
 let coming,editAt=0, marker=false
 function remember(){
  const old=memory.get(id),m=snapshot()
  if(m.find&&old?.find)m.top=old.top
  memory.set(id,m)
 }
 function pop(){
  if(location.hash!==base){coming=history.state;return}
  marker=false
  if(closing){closing=false;return}
  if(S.over||S.find){logUX('back_with_sheet_open');S.fresh=null;S.over=null;S.find=null;document.activeElement?.blur?.();draw()}
 }
 addEventListener('popstate',pop)
 addEventListener('hashchange',async()=>{
  let prev=base; base=location.hash
  if(!next)remember()
  next=null;marker=false;closing=false
  const dest=coming||history.state;coming=null
  id=dest?.id||key()
  const m=memory.get(id)
  history.replaceState({id,from:dest?.from||prev||'#/'},'')
  if(m)Object.assign(S,m.filters)
  if(S.route.name==='checkout'&&base==='#/cart'){
   if(Date.now()-editAt<10000)logUX('checkout_edit_loop')
   editAt=Date.now()
  }
  restoring=true;const token=++epoch
  try{await goTo(base,m?'back':'')}finally{restoring=false}
  if(S.route.name==='home')$('.w-aisles__in')?.scrollTo({left:0,behavior:'instant'})
  if(m?.find){S.find={...m.find};draw();$('#find').value=m.find.q}
  if(m){restore(m,token);requestAnimationFrame(()=>restore(m,token));setTimeout(()=>restore(m,token),240)}
 })
 ACT.focusBack=()=>{if(history.state?.from)history.back();else visit(S.route.name==='checkout'?'cart':'')}
 function position(){
  if(!$('.notice'))return;const h=$('.w-head')?.getBoundingClientRect()
  if(h&&$('.notice')){
   const n=$('.notice'),c=$('.w-cartbtn')?.getBoundingClientRect()
   n.style.top=Math.max(0,h.bottom+(innerWidth<720?2:8))+'px'
   if(innerWidth>=720&&c)n.style.right=(innerWidth-c.right)+'px'
  }
 }
 AFTER.push(()=>{
  position()
  if(restoring||base!==location.hash||closing)return
  if(S.over&&!marker){history.pushState({...history.state,id,sheet:true},'');marker=true}
  else if(!S.over&&marker&&!next){marker=false;closing=true;history.back()}
 })
 for(const t of ['scroll','resize'])addEventListener(t,position,{passive:true})
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&S.fresh&&!S.over&&!S.find)run('dismiss')
  if(e.key==='Enter'&&e.target.id==='find'&&S.find&&!S.find.q.includes(',')){remember();next=id}
 },true)
 let last,press=[],gesture
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#/"]'),btn=e.target.closest('button,a')
  if(a&&a.hash!==location.hash&&!a.dataset.act){
   if(S.invalid&&a.hash==='#/checkout'){e.preventDefault();return}
   remember();next=id
   if(a.hash.startsWith('#/coin/'))S.arrival=a.closest('.p-card')?.dataset.span||S.over?.span||'d'
   if(marker){e.preventDefault();marker=false;history.replaceState({id:key(),from:base},'',a.hash);dispatchEvent(new HashChangeEvent('hashchange'));return}
   if(S.route.name==='checkout'&&a.hash==='#/cart'&&history.state?.from==='#/cart'){e.preventDefault();history.back();return}
  }
  if(!btn||btn.matches('.p-plus,[data-act=add],[data-act=up],[data-act=addUsd]'))return
  const time=Date.now();press=last===btn?press.filter(x=>time-x<1000):[];last=btn
  press.push(time);if(press.length===3)logUX('rage_tap')
 },true)
 document.addEventListener('pointerdown',e=>{
  if(e.target.id==='find'&&!S.find)remember()
  if(e.target.closest('.notice'))pauseToast(true)
  if(e.target.closest('.w-cobar,.notice,.w-tabs')&&document.elementsFromPoint(e.clientX,e.clientY).some(x=>x.matches('#main .p-plus,#main .s-actions button')))logUX('covered_tap')
  const a=e.target.closest('.notice,.w-sheet__head,.w-qv__head')
  if(a){gesture={x:e.clientX,y:e.clientY,t:Date.now(),toast:a.matches('.notice')}}
 },true)
 document.addEventListener('pointerup',e=>{
  if(!gesture)return
  const {x,y,t,toast}=gesture;gesture=null
  const dy=e.clientY-y,dx=Math.abs(e.clientX-x)
  if(toast){if(dy< -24||dx>32)run('dismiss');else if(e.pointerType!=='mouse')pauseToast(false)}
  else if(dy>=80||dy>25&&dy/(Date.now()-t)>.55)run('close')
 },true)
 document.addEventListener('pointercancel',()=>{if(gesture?.toast)pauseToast(false);gesture=null})
 for(const t of ['pointerover','pointerout'])document.addEventListener(t,e=>{
  if(e.pointerType==='mouse'&&e.target.closest('.notice')&&!e.relatedTarget?.closest?.('.notice'))pauseToast(t==='pointerover')
 })
}
