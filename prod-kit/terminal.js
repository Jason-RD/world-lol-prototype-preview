// Small embeddable paper adapter. The full workspace uses the advanced replay engine.
// Inject a display quote, clock and explicit simulated-fill sink. No signing or networking.
import {boundLev,sizePreset,quickControls} from './godcandle.js';
import {escapeText as e} from './storefront.js';
const positive=x=>Number.isFinite(x)&&x>0;
export function paperQuote({market,stake,lev,side,win=0,stop=0},now=Date.now()){
 const {symbol,mark,observedAt,validUntil,cap,maintenance,venueRate,builderRate,allowed}=market;
 if(!allowed||!symbol||!positive(mark)||!Number.isFinite(observedAt)||!Number.isFinite(validUntil)||!(observedAt<=now&&now<validUntil))throw Error('Market unavailable or quote expired.');
 if(![venueRate,builderRate,maintenance].every(v=>Number.isFinite(v)&&v>=0&&v<1)||builderRate>.001)throw Error('Check the fee and margin schedule.');
 if(![1,-1].includes(side)||!Number.isInteger(cap)||cap<1||lev!==boundLev(lev,cap)||!positive(stake)||stake<10||maintenance*lev>=1)throw Error('Check size and leverage.');
 const value=stake*lev/(1+lev*(venueRate+builderRate)),units=value/mark;
 const venueFee=value*venueRate,builderFee=value*builderRate,margin=stake-venueFee-builderFee;
 const liquidation=Math.max(0,(mark-side*margin/units)/(1-side*maintenance));
 if(![value,units,margin].every(positive)||!Number.isFinite(liquidation))throw Error('Invalid amount.');
 if(![win,stop].every(x=>Number.isFinite(x)&&x>=0)||win&&side*(win-mark)<=0||stop&&(side*(mark-stop)<=0||side*(stop-liquidation)<=0))throw Error('Adjust TP or SL before opening.');
 return Object.freeze({paper:true,symbol,mark,observedAt,side,stake,lev,win,stop,value,units,margin,venueFee,builderFee,liquidation,era1Lol:Math.round(builderFee*10000)/100})
}
export function mountPaperTicket(root,{readMarket,readCash,onPaperFill,clock=Date.now,initial=100}){
 let stake=initial,lev=1,last;
 const action=(name,value)=>`data-event="${e(name)}" data-value="${e(value)}"`;
 const quote=(market,side)=>paperQuote({market,stake,lev,side},clock());
 function paint(msg=''){
  try{
   const market=readMarket();
   lev=boundLev(lev,market.cap);
   const a=quote(market,1),b=quote(market,-1);
   last=market.observedAt;
   root.innerHTML=`<strong>${e(a.symbol)} · Demo · $${e(stake)} margin</strong>${quickControls({lev,max:market.cap,value:a.value,reward:a.era1Lol,off:stake>readCash(),action,risk:'Est. liquidation · Short '+b.liquidation.toFixed(2)+' / Long '+a.liquidation.toFixed(2)})}<p role="status">${e(msg|| (stake>readCash()?'Choose a smaller margin.':''))}</p>`
  }catch(err){root.textContent='Demo · '+err.message}
 }
 function process(event){
  const el=event.target.closest('[data-event],input[type="range"]');if(!el)return;
  const n=+el.dataset.value;
  if(event.type==='change'){if(el.matches('input'))lev=+el.value;paint();return}
  if(el.dataset.event==='px.percent'){stake=Math.max(10,sizePreset(readCash(),n));paint();return}
  if(el.dataset.event!=='px.fast')return;
  const market=readMarket();
  if(last!==market.observedAt||!(readCash()>=stake)){paint('Quote or balance changed. Review the new values.');return}
  try{onPaperFill(quote(market,n));paint('Paper fill recorded.')}catch(err){paint(err.message)}
 }
 root.addEventListener('change',process);root.addEventListener('click',process);paint();
 return {refresh:()=>paint(),destroy(){root.removeEventListener('change',process);root.removeEventListener('click',process);root.replaceChildren()}}
}
