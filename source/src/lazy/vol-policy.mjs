// All upsell surfaces use the same bounded observation and cart reservation.
// The local-file build uses the supplied snapshot. Never downgrade a failed
// network observation to the older snapshot.
import {hedgeSize} from '../../../prod-kit/personalization-engine.js';
const W=globalThis.W, connected=document.body.dataset.book==='server';
const frozen=W.byId['pt-vol'].vaultSize;
let deskHeld={};
let report=connected?null:{source:'snapshot',sizeUsd:frozen,heldUsd:0}, dead, rev=0;
function size(){
  if(!report || !['snapshot','verified'].includes(report.source))return 0;
  if(report.source==='verified'){
    const age=Date.now()-report.observedAtMs;
    if(!Number.isFinite(age)||age<0||age>60000)return 0;
  }
  return Number.isFinite(report.sizeUsd)&&report.sizeUsd>0?Math.min(frozen,report.sizeUsd):0;
}
function held(){
  return Number.isFinite(report?.heldUsd)&&report.heldUsd>=0 ? report.heldUsd : Infinity;
}
const policy=globalThis.WLVol={
  note:()=>report?.source==='snapshot'?'Demo snapshot limit.':'Checked against current vault capacity.',
  limit(c=W.byId['pt-vol']){
    const vol=c.sym==='VOL';
    const observed=vol?size():c.vaultSize;
    const ceiling=Number.isFinite(observed)&&observed>0?Math.floor(observed/100)*10:0;
    const used=vol?held():Number(deskHeld[c.sym]||0);
    return Math.max(0,Math.floor(ceiling-used));
  },
  remaining(c){
    return Math.max(0,W.maxOf(c)-(W.S.cart.find(x=>x.id===c.id)?.usd||0));
  },
  exceeded(){
    return W.S.cart.find(x=>{const c=W.byId[x.id];return c?.pt && (W.S.restricted || !c.sale || !Number.isFinite(x.usd) || x.usd<10 || x.usd>W.maxOf(c))});
  },
  suggest(btc){
    return hedgeSize(btc,size(),W.S.cart.find(x=>x.id==='pt-vol')?.usd||0,W.maxOf(W.byId['pt-vol']));
  },
  update(next){
    if(next?.holdings)deskHeld={...next.holdings};
    ++rev;
    const old=report;
    report=next;
    clearTimeout(dead);
    if(next?.source==='verified' && size())dead=setTimeout(()=>policy.update(null),Math.max(1,next.observedAtMs+60001-Date.now()));
    if(old?.sizeUsd!==next?.sizeUsd||old?.heldUsd!==next?.heldUsd||old?.source!==next?.source){
      if(globalThis.P13)P13.version++;
      if(W.S.route.name!=='desk') W.draw(true);
    }
  }
};
async function refresh(){
  const start=rev;
  try{
    const res=await fetch('/v1/vol-capacity',{cache:'no-store',signal:AbortSignal.timeout(4000)});
    const value=res.ok?await res.json():null;
    if(rev===start)policy.update(value);
  }catch{if(rev===start)policy.update(null)}
}
if(connected){
  void refresh();
  setInterval(()=>{if(!document.hidden&&W.S.route.name!=='desk')void refresh()},15000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refresh()});
}
