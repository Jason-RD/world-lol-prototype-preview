import {config,paperAccount,weeklyBoard} from './perps-service.js';
// Mount per authenticated session. Market ticks and leaderboard observations come only from the host.
export function createPaperAPI({clock=Date.now,weekly,account=paperAccount()}={}){
 let mark=null;
 const listeners=new Set();
 const emit=(channel,payload)=>{for(const fn of listeners)fn(channel,structuredClone(payload))};
 function tick(q,capacity){const event=account.tick(q,clock(),capacity);mark=structuredClone(q);emit('market',mark);if(event?.kind)emit('account',account.state());return event}
 const send=(body,status=200)=>Response.json(body,{status,headers:{'cache-control':'no-store'}});
 async function handle(request){
  const {pathname}=new URL(request.url);
  if(!pathname.startsWith('/v1/'))return send({error:'LIVE_DISABLED'},403);
  const path=request.method+' '+pathname.slice(3);
  try{
   if(path==='GET /status')return send({book:'paper',live:false,pricePaused:!account.ready(clock())});
   if(path==='GET /market')return send(mark);
   if(path==='GET /config')return send(config);
   if(path==='GET /leaderboard'){
    try{
     const snapshot=await weekly?.();
     if(!snapshot||!Array.isArray(snapshot.accounts))return send({error:'NO_SNAPSHOT'},503);
     return send(weeklyBoard(snapshot.accounts,snapshot));
    }catch{return send({error:'UNAVAILABLE_WEEK'},503)}
   }
   if(path==='GET /account')return send(account.state());
   if(path==='GET /account/history')return send(account.state().events);
   if(path==='POST /orders')return send(account.submit(await request.json(),clock()),202);
   if(/^GET \/orders\/[A-Za-z0-9_-]{1,64}$/.test(path))return send(account.lookup(path.split('/').pop())||null);
   if(path==='PUT /account/settings'){account.setLimit((await request.json()).dailyLimit);return send(account.state())}
   return send({error:'LIVE_DISABLED'},403)
  }catch(e){return send({error:/^[A-Z_]+$/.test(e.message)?e.message:'INVALID'},e.message==='RATE_LIMIT'?429:400)}
 }
 return {handle,tick,subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn)}}
}
