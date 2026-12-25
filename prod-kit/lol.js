// Dollar volume parsed to cents, all allocations in millionths. Only spot fees qualify here.
export const UNIT15=1_000_000n, ERA15=100_000_000n*UNIT15;
const keys=['other','meme','theirOther','theirMeme'];
export const example15={other:'100',meme:'25',theirOther:'1000',theirMeme:'500',era:'1'};
export function feeMicros(text,bps){
 const s=String(text).trim();
 if(![25,100].includes(bps)||!/^\d{1,12}(\.\d{0,2})?$/.test(s))throw RangeError('Use positive dollars or zero, up to 12 digits and two decimal places.');
 const [whole,cents='']=s.split('.');
 return (BigInt(whole)*100n+BigInt(cents.padEnd(2,'0')))*BigInt(bps)
}
export function issue(fee,era,room,ref=false){
 if(typeof fee!=='bigint'||fee<0n||fee>10n**20n||!Number.isInteger(era)||era<1||era>64||typeof room!=='bigint'||room<0n||room>ERA15)throw RangeError('Check fee, era and room.');
 let shopper=0n,bonus=0n;const parts=[];
 while(fee>0n){
  const rebate=f=>f*100n>>BigInt(era-1);
  const total=f=>rebate(f)+(ref?rebate(f)/10n:0n);
  let x=fee;
  if(total(x)>room){
   let lo=0n,hi=x;
   while(lo<hi){const m=(lo+hi+1n)/2n;if(total(m)<=room)lo=m;else hi=m-1n}
   x=lo
  }
  const a=rebate(x),b=ref?a/10n:0n;
  if(x)parts.push({era,fee:x,shopper:a,bonus:b});
  shopper+=a;bonus+=b;room-=a+b;fee-=x;
  if(fee){era++;room=ERA15}
 }
 return {era,room,shopper,bonus,parts}
}
export function rebatePlan(data){
 const [a,b,c,d]=keys.map((k,i)=>feeMicros(data[k],i%2?100:25));
 const era=Number(data.era);
 const own=issue(a+b,era,ERA15);
 const referred=issue(c+d,own.era,own.room,true);
 return {yourFee:a+b,theirFee:c+d,yours:own.shopper,theirs:referred.shopper,bonus:referred.bonus,total:own.shopper+referred.bonus,from:era,end:referred.era,remaining:referred.room}
}
const fmt=x=>(x/UNIT15).toLocaleString('en-US')+('.'+(x%UNIT15).toString().padStart(6,'0')).replace(/0+$/,'').replace(/\.$/,'');
const dollars=x=>{const [a,b='']=fmt(x).split('.');return '$'+a+'.'+b.padEnd(2,'0')};
export function rebateResults(model){
 let r;
 try{r=rebatePlan(model)}catch{return '<p role="alert">Enter $0 or more in each field, with up to 12 digits and 2 decimal places.</p>'}
 return `<small>DEMO · ERA ${r.from}${r.end!==r.from?' → '+r.end:''}</small>
 <h3>Your total</h3><b data-total15>${fmt(r.total)} LOL</b>
 <dl>${[['Your fees',dollars(r.yourFee)],['Your rebate',fmt(r.yours)+' LOL'],['Friends’ fees',dollars(r.theirFee)],['Friends keep',fmt(r.theirs)+' LOL'],['Your 10% bonus',fmt(r.bonus)+' LOL']].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <small>${fmt(r.remaining)} LOL left in this example’s Era ${r.end}.</small>`
}
export function flywheel(model=example15){
 const safe=x=>/^\d{0,12}(\.\d{0,2})?$/.test(String(x))?String(x):'';
 return `<section class="earn15" data-fly15><div><strong>LOL · SOLANA SPL · 6 DECIMALS</strong><h2>Fees in, LOL back</h2>
 <p>Enter spot trading volume. Each friend keeps their full rebate. You get an extra 10% of their LOL forever.</p>
 <div class="input15"><div></div><b>Other · 0.25%</b><b>Memes · 1%</b>${keys.map((key,i)=>`${i%2?'':`<b>${i?'Friends':'You'}</b>`}<label>$<input data-amount15="${key}" inputmode="decimal" aria-label="${i<2?'Your':'Friends’'} ${i%2?'meme':'other'} volume in dollars" value="${safe(model[key])}"></label>`).join('')}</div>
 <div class="era15"><select aria-label="Starting era" data-amount15="era">${[1,2,3,4,5,6].map(i=>`<option value="${i}" ${i===+model.era?'selected':''}>Era ${i} · ${100/2**(i-1)} LOL per $1 fee</option>`).join('')}</select><button data-reset15>Reset</button></div>
 <small>Starts with a full era and counts your trades first. Both rebates and referral bonuses use the same 100 million LOL per era. When it fills, the rate halves. Gas and bridge costs don’t count.</small></div>
 <div class="earned15" aria-live="polite">${rebateResults(model)}</div></section>`
}
// One delegated listener handles lazy navigation and preserves focus while typing.
export function bindFlywheel(root,model=()=>({...example15})){
 const change=e=>{
  const block=e.target.closest('[data-fly15]');if(!block)return;
  const reset=e.target.closest('[data-reset15]');
  if(e.type==='click'&&!reset||e.type!=='click'&&!e.target.hasAttribute('data-amount15'))return;
  const data=model();
  for(const item of block.querySelectorAll('[data-amount15]')){
   const k=item.dataset.amount15;if(![...keys,'era'].includes(k))continue;
   if(reset)item.value=example15[k];data[k]=item.value
  }
  block.querySelector('.earned15').innerHTML=rebateResults(data)
 };
 const events=['click','input','change'];for(const n of events)root.addEventListener(n,change);
 return ()=>events.forEach(n=>root.removeEventListener(n,change))
}
