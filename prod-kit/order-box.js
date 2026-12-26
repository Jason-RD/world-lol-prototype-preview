// Amounts and fees are integers. The keeper must fence each event by persistent revision.
// No call to a wallet, contract or signing library occurs in this module.
function requireValue(v,msg){if(!v)throw new RangeError(msg)}
const int=Number.isSafeInteger;
export function slicePlan({id,mode,totalCents,feeUnits,count=4,everyMs=900000,startMs,expiresMs,foxBudgetCents=0,foxShare=0,ensemble=false,impactBps=0}){
 requireValue(typeof id==='string'&&id&&['turtle','fox'].includes(mode)&&!ensemble,'Spot Order Box only');
 requireValue(int(totalCents)&&totalCents>=100000&&int(feeUnits)&&feeUnits>=0,'Requires $1,000 and a quoted fee');
 requireValue(int(count)&&count>=2&&count<=Math.floor(totalCents/500)&&count<=10000,'Slice size or count');
 requireValue(int(everyMs)&&everyMs>0&&int(startMs)&&startMs>=0&&int(expiresMs)&&expiresMs>startMs+(count-1)*everyMs,'Invalid schedule');
 requireValue(int(impactBps)&&impactBps>=0&&impactBps<=10000,'Impact limit');
 requireValue(int(foxBudgetCents)&&foxBudgetCents>=0&&(mode==='turtle'?foxShare===0&&foxBudgetCents===0:[10,20,35].includes(foxShare)&&foxBudgetCents>0),'Fox requires explicit cost and volume limits');
 const cum=(n,i)=>Number(BigInt(n)*BigInt(i)/BigInt(count));
 const slices=Array.from({length:count},(_,i)=>({
   key:id+'/'+i,at:startMs+i*everyMs,cents:cum(totalCents,i+1)-cum(totalCents,i),feeUnits:cum(feeUnits,i+1)-cum(feeUnits,i)
 }));
 return {id,mode,totalCents,count,slices,expiresMs,foxBudgetCents,foxShare,impactBps,
   revision:0,executed:[],state:'working',next:0,unspent:totalCents,paidFees:0,extraCost:0,decoyVolume:0}
}
export function advance(box,event){
 const {revision,id,at,type}=event;
 if(box.executed.includes(id))return box;
 requireValue(typeof id==='string'&&id&&box.revision===revision&&['working','paused'].includes(box.state),'Stale event');
 requireValue(int(at)&&at>=0&&at>=(box.lastAt??0),'Clock');
 const b={...box,lastAt:at,revision:revision+1,executed:[...box.executed,id]};
 if(type==='cancel'||at>=b.expiresMs)return {...b,state:type==='cancel'?'cancelled':'expired',refundableCents:b.unspent};
 if(type==='pause'||type==='resume')return {...b,state:type==='pause'?'paused':'working'};
 requireValue(b.state==='working'&&at>=b.slices[b.next].at,'Not due');
 const slice=b.slices[b.next];
 requireValue(event.key===slice.key&&event.freshUntil>at&&int(event.freshUntil)&&event.sellChecked===true&&int(event.impactBps)&&event.impactBps>=0,'Route needs approval');
 if(type==='skip'||event.impactBps>b.impactBps)return {...b,state:'paused'};
 if(type==='decoy'){
   requireValue(b.mode==='fox'&&int(event.cost)&&event.cost>=0&&int(event.volume)&&event.volume>0,'Fox limits');
   if(b.extraCost+event.cost>b.foxBudgetCents||BigInt(b.decoyVolume+event.volume)*100n>BigInt(b.totalCents)*BigInt(b.foxShare))return {...b,mode:'turtle'};
   b.extraCost+=event.cost;b.decoyVolume+=event.volume;
   if(b.extraCost===b.foxBudgetCents)b.mode='turtle';
   return b // Decoys never accrue a fee or LOL.
 }
 requireValue(type==='fill'&&event.cents===slice.cents,'Fill mismatch');
 b.next++;b.paidFees+=slice.feeUnits;b.unspent-=slice.cents;
 if(b.next===b.count)b.state='complete';
 return b
}
