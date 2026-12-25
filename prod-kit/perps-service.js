// Paper only. All times UTC epoch milliseconds. Balance mutations are rounded to microdollars.
const need=(ok,code='INVALID')=>{if(!ok)throw new Error(code)};
const positive=n=>Number.isFinite(n)&&n>0, usd6=n=>Math.round(n*1e6)/1e6;
const hour=3600000, day=24*hour, week=7*day;
export const monday=t=>Math.floor((t+3*day)/week)*week-3*day;
export const config=Object.freeze({book:'paper',fee:.001,maintenance:.025,liquidation:.01,leverage:Object.freeze([1,2,5,10,20]),wait:300,limit:1000});
export function priceValid(tick,now){
 return !!tick&&positive(tick.mid)&&positive(tick.mark)&&Number.isFinite(tick.funding)&&tick.at<=now&&now-tick.at<3000&&Math.abs(tick.mid-tick.mark)<=tick.mark*.005
}
export function preview({cash,lev=5,side=1,mid,funding=0,capital=25000}){
 need([cash,mid,capital].every(positive)&&[1,-1].includes(side)&&config.leverage.includes(lev)&&Number.isFinite(funding));
 const value=Math.min(lev*cash/(1+lev*config.fee),capital*3*.05),fee=usd6(value*config.fee),margin=cash-fee,qty=value/mid;
 const liq=Math.max(0,(mid-side*margin/qty)/(1-side*.025));
 return {value,qty,entry:mid,margin,lev,side,fee,liq,effective:value/margin,hourly:usd6(value*Math.max(.00002,side*funding)),sampleLol:usd6(fee*100)}
}
// One isolated account. Call tick for each ordered exchange observation.
// input capacity excludes this account. Host reserves shared capacity atomically.
export function paperAccount({cash=10000,capital=25000}={}){
 need(positive(cash)&&positive(capital));
 let pos=null,pending=null,last=-Infinity,tape,fees=0,insurance=0,daily=0,limit=0,sessionDay;
 const events=[],orders=new Map(),processed=new Set();
 const state=()=>structuredClone({cash,pos,pending,fees,insurance,daily,limit,earned:0,events});
 function submit(o,now){
  need(o?.book==='paper','LIVE_DISABLED');need(typeof o.clientOrderId==='string'&&/^[a-zA-Z0-9_-]{1,64}$/.test(o.clientOrderId));
  if(orders.has(o.clientOrderId))return structuredClone(orders.get(o.clientOrderId));
  need(['UP','DOWN','FLAT'].includes(o.action)&&config.leverage.includes(o.leverage??5)&&(!o.stop||positive(o.stop))&&Number.isSafeInteger(now));
  need(now-last>=1000,'RATE_LIMIT');need(!pending,'BUSY');need(priceValid(tape,now),'PAUSED_PRICE');
  last=now;pending={id:o.clientOrderId,action:o.action,stop:o.stop||0,lev:o.leverage??5,at:now,status:'queued'};
  orders.set(pending.id,pending);return structuredClone(pending)
 }
 function tick(t,now=t.at,{gross=0,net=0,paused=false}={}){
  need(!tape||t.at>tape.at,'OUT_OF_ORDER');tape={...t};
  if(!priceValid(t,now))return 'PAUSED_PRICE';
  const today=Math.floor(t.at/day);if(today!==sessionDay){sessionDay=today;daily=0}
  const key=Math.floor(t.at/hour);
  if(pos&&key>pos.hour&&!processed.has(key)){
   const hold=usd6(pos.qty*t.mid*Math.max(.00002,pos.side*t.funding));
   pos.margin-=hold;pos.hour=key;processed.add(key);fees=usd6(fees+hold);
   events.push({kind:'hold',fee:hold,at:t.at,lol:0})
  }
  const equity=pos?pos.margin+pos.qty*pos.side*(t.mid-pos.entry):cash;
  const liquidating=pos&&equity<=.025*pos.qty*t.mid;
  if(pos&&((pos.stop&&pos.side*(t.mid-pos.stop)<=0)||liquidating)&&!pos.trigger)pos.trigger={time:t.at,liq:!!liquidating};
  if(liquidating&&pos.trigger)pos.trigger.liq=true;
  const trigger=pos?.trigger;
  if(trigger?t.at-trigger.time<300:!pending||t.at-pending.at<300)return 'waiting';
  const cmd=trigger?'FLAT':pending.action,side=cmd==='UP'?1:cmd==='DOWN'?-1:0;
  const deny=code=>{if(pending)Object.assign(pending,{status:code});pending=null;return code};
  if(side&&pos?.side===side||!side&&!pos)return deny('NO_CHANGE');
  const value=pos?pos.qty*t.mid:0,forced=!!trigger?.liq;
  const exitFee=usd6(Math.max(0,Math.min(equity,value*(forced?.01:.001))));
  const free=usd6(Math.max(0,equity-exitFee)),delta=pos?pos.margin+pos.fee-free:0;
  if(side&&(free<=0||limit&&daily+delta>=limit))return deny('DAILY_LIMIT');
  const next=side?preview({cash:free,mid:t.mid,lev:pending.lev,side,funding:t.funding,capital}):null;
  if(next){
   need(Number.isFinite(gross)&&gross>=Math.abs(net));
   const newNet=net+side*next.value,heavy=Math.abs(newNet)>Math.abs(net);
   if(paused||heavy&&(gross+next.value>3*capital||Math.abs(newNet)>1.8*capital))return deny('CAPACITY');
   if(pending.stop&&(side*(pending.stop-t.mid)>=0||side*(pending.stop-next.liq)<=0))return deny('INVALID_STOP');
  }
  const tierFee=(next?.fee||0)+(forced?0:exitFee);
  fees=usd6(fees+exitFee+(next?.fee||0));insurance=usd6(insurance+.1*tierFee+(forced?exitFee:0));daily=usd6(daily+delta);
  const event={id:pending?.id,at:t.at,action:cmd,mid:t.mid,exitFee,entryFee:next?.fee||0,heldMs:pos?t.at-pos.at:0,kind:forced?'liquidation':trigger?'stop':next&&pos?'flip':next?'open':'close',previewLol:usd6(tierFee*100),creditedLol:0};
  events.push(event);cash=next?0:free;
  pos=next?{...next,at:t.at,hour:key,stop:pending.stop}:null;
  if(pending)Object.assign(pending,{status:trigger?'superseded':'filled',event});
  pending=null;return structuredClone(event)
 }
 return {state,submit,tick,lookup:id=>structuredClone(orders.get(id)),setLimit:n=>{need(Number.isFinite(n)&&n>=0);limit=n},ready:now=>priceValid(tape,now)}
}
// Score sub-periods between external cash flows. Each close is before the next deposit or withdrawal.
export function weeklyBoard(accounts,{start,netRevenueCents,priceMicros,carryMicros=0}){
 need(start===monday(start)&&[netRevenueCents,carryMicros,priceMicros].every(n=>Number.isSafeInteger(n)&&n>=0)&&priceMicros>0);
 const pool=BigInt(netRevenueCents)*500_000_000n/BigInt(priceMicros)+BigInt(carryMicros);
 const seen=new Set(),rows=[];
 for(const a of accounts){
  if(a.book!=='live')continue;
  need(/^[\w-]+\/[\w-]+$/.test(a.id)&&!seen.has(a.id),'BAD_ID');seen.add(a.id);
  let t=start,product=1,avg=0;
  for(const b of a.periods){
   need(b.start===t&&b.end>t&&b.end<=start+week&&positive(b.open)&&Number.isFinite(b.close)&&b.close>=0);
   t=b.end;product*=b.close/b.open;avg+=(b.open+b.close)*.5*((b.end-b.start)/week);
  }
  need(Number.isFinite(product)&&Number.isFinite(avg)&&t===start+week,'WEEK_GAP');
  const trades=new Set(a.fills.filter(x=>x.at>=start&&x.at<t&&x.heldMs>=30000&&x.id).map(x=>x.id)).size;
  if(trades<20||avg<100)continue;
  need(Number.isSafeInteger(a.feesCents)&&a.feesCents>=0);
  rows.push({id:a.id,score:product-1,trades,avg,cap:BigInt(a.feesCents)*2500000000n/BigInt(priceMicros)})
 }
 let rest=pool;
 const winners=rows.sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id)).slice(0,10).map(({cap,...a},i)=>{
  const share=i<3?pool*[30n,20n,12n][i]/100n:pool*38n/700n,award=share<cap?share:cap;
  rest-=award;return {...a,rank:i+1,awardMicros:award.toString()}
 });
 return {start,end:start+week,rows:winners,poolMicros:pool.toString(),rolloverMicros:rest.toString()}
}
