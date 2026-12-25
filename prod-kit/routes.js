// Transport boundary for independently quoted L3/L4 routes. No ambient wallets or credentials.
import {verifyQuote,bestQuote,transactionMap} from './checkout.js';
const requireOk=(v,msg)=>{if(!v)throw new TypeError(msg)};
const supported=['Relay','LI.FI','Jupiter','1inch','Ensemble','Turtle','Fox'];
export function gateway(url,fetcher=globalThis.fetch){
 const origin=new URL(url);
 requireOk(origin.protocol==='https:'&&!origin.username&&!origin.password,'Secure gateway required');
 return async function request(provider,payload,signal){
  requireOk(supported.includes(provider),'Unknown provider');
  const href=new URL('/v1/route/'+encodeURIComponent(provider.toLowerCase()),origin);
  const res=await fetcher(href,{method:'POST',signal,redirect:'error',headers:{'content-type':'application/json'},body:JSON.stringify(payload)});
  requireOk(res.ok,'Route source unavailable');
  return res.json()
 }
}
export async function offers(ctx,{request,override,signal,clock=Date.now}){
 const providers=new Set();
 for(const l of ctx.lines){
  if(l.ensemble)providers.add('Ensemble');
  if(l.mode&&l.mode!=='now')providers.add(l.mode==='fox'?'Fox':'Turtle');
  if(ctx.funds.some(f=>f.chain===l.chain))providers.add(l.chain==='solana'?'Jupiter':'1inch');
  if(ctx.funds.some(f=>f.chain!==l.chain)){providers.add('Relay');providers.add('LI.FI')}
 }
 const body={cartVersion:ctx.cartVersion,lines:ctx.lines,funds:ctx.funds.map(({key,chain,asset,spendableCents})=>({key,chain,asset,spendableCents}))};
 const attempted=await Promise.allSettled([...providers].map(p=>request(p,body,signal)));
 if(signal?.aborted)throw new Error('Aborted');
 const all=attempted.filter(x=>x.status==='fulfilled'&&Array.isArray(x.value)).flatMap(x=>x.value);
 const now={...ctx,now:clock()};
 const q=bestQuote(all.filter(x=>Array.isArray(x?.steps)&&x.steps.every(s=>supported.includes(s?.provider))),now,override);
 if(!q)return null;
 verifyQuote(q,now);
 return {quote:structuredClone(q),html:transactionMap(q,now)}
}
// Slice costs are supplied by a fresh router quote at execution. Emit intents only.
export function schedule({id,mode,cents,slices,everyMinutes,start,foxCapBps=0}){
 requireOk(typeof id==='string'&&id.length&&['fox','turtle'].includes(mode)&&Number.isSafeInteger(cents)&&cents>=100000,'Order must be at least $1,000');
 requireOk([2,4,8].includes(slices)&&Number.isSafeInteger(everyMinutes)&&everyMinutes>=1&&everyMinutes<=1440&&Number.isSafeInteger(start),'Invalid schedule');
 requireOk(Number.isInteger(foxCapBps)&&foxCapBps>=0&&foxCapBps<=10000&&(!foxCapBps||mode==='fox'),'Invalid sell-back limit');
 return {id,mode,cents,foxCapBps,cancelled:false,legs:Array.from({length:slices},(_,i)=>({key:id+'/'+i,due:start+60000*i*everyMinutes,cents:Math.floor(cents/slices)+Number(i<cents%slices),status:'queued'}))}
}
export function advance(order,event){
 const next=structuredClone(order),x=next.legs.find(l=>l.key===event.key);
 if(event.type==='cancel'){
  next.cancelled=true;for(const l of next.legs)if(l.status==='queued')l.status='released'
 }else if(event.type==='dispatch'){
  requireOk(!next.cancelled&&x?.status==='queued'&&event.now>=x.due,'Slice unavailable');
  requireOk(event.guardPassed===true&&event.expires>event.now&&!next.legs.some(l=>l.status==='routing'),'Expired or unsafe quote');
  x.status='routing'
 }else if(event.type==='settle'){
  if(x?.status==='filled'&&x.tx===event.tx)return next;
  requireOk(x?.status==='routing'&&event.tx&&!next.legs.some(y=>y.tx===event.tx),'Unexpected fill');
  x.tx=event.tx;x.status='filled'
 }else if(event.type==='retry'){
  requireOk(x?.status==='routing'&&event.confirmedUnfilled===true,'Reconcile first');x.status=next.cancelled?'released':'queued'
 }else throw Error('Unknown event');
 next.releaseCents=next.legs.reduce((s,l)=>s+(l.status==='released'?l.cents:0),0);
 next.sellBackCapCents=Number(BigInt(next.legs.reduce((s,l)=>s+(l.status==='filled'?l.cents:0),0))*BigInt(next.foxCapBps)/10000n);
 return next
}
