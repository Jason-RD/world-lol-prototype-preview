import {paperAccount,preview,weeklyBoard} from './perps-service.js';
import {sampleTraders} from './godcandle.js';
const fmt=x=>x.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
export function weeklyPanel(){
 const start=Date.UTC(2026,11,14);
 const sample=sampleTraders.map((a,i)=>({book:'live',id:a.chain+'/'+a.address,
  periods:[{start,end:start+604800000,open:2500,close:2540-i*36}],
  feesCents:12000-i*1500,fills:Array.from({length:25-i},(_,j)=>({at:start+(j+1)*120000,heldMs:45000,id:String(j)}))}));
 const board=weeklyBoard(sample,{start,netRevenueCents:200000,priceMicros:100000});
 return `<section class="weekly16"><small>DEMO · DEC 14–20 UTC</small><h1>Weekly leaders</h1>
 <p>Sample rankings by seven-day time-weighted performance. Deposits and withdrawals don’t count.</p>
 <div class="prizes15">${board.rows.map(x=>`<div>#${x.rank}<b>${fmt(Number(x.awardMicros)/1e6)} LOL</b></div>`).join('')}</div>
 ${board.rows.map(x=>`<a href="#/wallet/${x.id}"><b>${x.rank} · ${sampleTraders[x.rank-1].name} ↗</b><span>${x.trades} trades</span></a>`).join('')}
 <details><summary>How weekly prizes work</summary><p>Example only. No payout. A qualifying live account would need at least 20 trades held 30 seconds each and $100 average equity. Weeks reset Monday at 00:00 UTC.</p><p>The example uses 5% of weekly net revenue from operations to buy LOL. First through third get 30%, 20% and 12% of the pool. Fourth through tenth share 38%. Each award is capped at a quarter of that trader’s fees. Unused LOL carries forward.</p></details></section>`
}
// Same paper engine in the offline client and Node handler. Ticks enter through an explicit clock.
export function practice(getPrice,refresh){
 let a=paperAccount(),lev=5,busy=false,msg='',last=0,loss=0;
 function draw(){
  const {cash,pos,fees}=a.state(),mid=getPrice(),equity=pos?pos.margin+pos.qty*pos.side*(mid-pos.entry):cash;
  if(!(mid>0))return '<p>Waiting for a recent BTC mark.</p>';
  const q=side=>preview({cash:Math.max(equity,.01),lev,side,mid}),l=q(1),s=q(-1);
  return `<section class="quick16"><small>BTC · DEMO · SEPARATE PAPER BALANCE</small><h1>One position</h1>
  <p>All available margin · BTC $${fmt(mid)} · Replay</p>
  <h2>${pos?(pos.side===1?'Long':'Short')+' · ':''}$${fmt(Math.max(0,equity))}</h2>
  <div class="lev16">${[1,2,5,10,20].map(n=>`<button data-act="lev16" data-a="${n}" aria-pressed="${lev===n}">${n}×</button>`).join('')}</div>
  <dl>${[['Next position','$'+fmt(l.value)],['Effective leverage',fmt(l.effective)+'×'],['Margin after open','$'+fmt(l.margin)],['Liquidation · Long / Short',(l.liq?'$'+fmt(l.liq):'—')+' / $'+fmt(s.liq)],['Hourly holding cost','$'+fmt(l.hourly)],['Open fee · 0.1%','$'+fmt(l.fee)],['Fees paid','$'+fmt(fees)],['LOL preview · open','+'+fmt(l.sampleLol)+' LOL']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
  <div class="fire16">${[['DOWN','Short',-1],['FLAT','Close',0],['UP','Long',1]].map(([cmd,label,sign])=>`<button data-act="trade16" data-a="${cmd}" ${busy||sign===(pos?.side||0)?'disabled':''}>${label}</button>`).join('')}</div>
  <output role="status">${msg||'Choose Long or Short to start.'}</output>
  <p>Opposite side closes and flips. Fees apply to both legs. The position cap is $3,750. Holding cost uses the hourly floor or higher funding on the paying side. This replay uses neutral funding.</p>
  <p>Paper trades never credit LOL. The preview uses the first rebate era. A qualifying trade would need 30 seconds. No real funds.</p><button data-act="reset16" ${busy?'disabled':''}>Reset $10,000</button></section>`
 }
 const act={
 lev16(n){lev=Number(n);refresh()},
 reset16(){if(!busy){a=paperAccount();last=0;msg='Paper balance reset.';refresh()}},
 trade16(command){
  const now=Date.now();if(busy)return;
  if(now-last<1000){msg='Wait one second between orders.';refresh();return}
  const observe=()=>{const t=Date.now(),mid=getPrice();return a.tick({at:t,mid,mark:mid,funding:0})};
  try{
   observe();last=Date.now();a.submit({clientOrderId:'p'+last,book:'paper',action:command,leverage:lev},last);
   busy=true;msg='Waiting for the next tick…';refresh();
   const settle=()=>{try{
    const event=observe();
    if(event==='waiting'){setTimeout(settle,60);return}
    if(event==='PAUSED_PRICE'){msg='Waiting for a fresh price.';refresh();setTimeout(settle,650);return}
    msg=event.kind?`${event.kind} · $${fmt(event.exitFee+event.entryFee)} fees · +${fmt(event.previewLol)} LOL preview · Demo`:'Order outside current limits.';
   }catch{msg='Order stopped. Check the mark.'}
   busy=false;refresh()};
   setTimeout(settle,320)
  }catch{msg='No fresh price or position unavailable.';refresh()}
 }};
 return {draw,act}
}
