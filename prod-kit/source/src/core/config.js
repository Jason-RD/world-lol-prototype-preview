import defaults from '../../../ai-formula/approved.json' with {type:'json'};
const num=(x,a,b)=>Number.isFinite(x)&&x>=a&&x<=b;
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const safe=s=>typeof s==='string'&&/^[\w ,.·’'%-]{1,64}$/.test(s)&&!/\b(profit|guarantee|apr|apy|yield|returns?|risk.free|bps|ratio|baseline)\b/i.test(s);
function shape(x,d){
 if(d===defaults.rows.filters||d===defaults.rows.weights)return x&&typeof x==='object'&&Object.keys(x).every(k=>/^[a-zA-Z0-9_-]{1,40}$/.test(k)&& (d===defaults.rows.filters?num(x[k],0,1e10):num(x[k],0,2)));

 if(Array.isArray(d))return Array.isArray(x);
 if(d&&typeof d==='object')return x&&eq(Object.keys(x).sort(),Object.keys(d).sort())&&Object.keys(d).every(k=>shape(x[k],d[k]));
 return typeof d===typeof x
}
export function valid(x){
 try{
 const {shelves:s,packs:p,cues:c,popular:q,small_order_note:n,copy,ui}=x;
 const R=x.rank,D=defaults.rank,z=x.rows;
 if(!num(R.pace,1.5,2.5)||!num(R.normal,3,12)||!num(R.meme,8,15)||!eq(R.trade,D.trade)||!eq(R.gates,D.gates)||!eq(R.fill,D.fill)||!eq(R.small,D.small)||R.chainLimit!==1||!eq(R.pools,D.pools)||!eq(R.tie,D.tie)||R.vol.length!==3||!R.vol.every((v,i)=>num(v,D.vol[i]*.75,D.vol[i]*1.25)))return false;
 if(!Number.isInteger(z.limit)||!num(z.limit,5,32)||!Number.isInteger(z.minimum)||!num(z.minimum,3,10)||!num(z.minPool,0,1e9)||!num(z.minVolume,0,1e9)||!Object.values(z.priority).every(v=>v.every(i=>Number.isInteger(i)&&num(i,0,42))))return false;
 if(!eq(q.tie,defaults.popular.tie)||!['swaps_24h desc','swaps_pace'].includes(q.rank)||!num(q.fallback,10,50)||!num(q.min,3,8)||!num(c.minTrades,500,2000)||c.double!==2||c.triple!==3)return false;
 const tokens=l=>typeof l==='string'&&/^[A-Z0-9]{1,16}( [A-Z0-9]{1,16}){1,7}$/.test(l);
 const a=s.home_order,r=p.home_packs;
 return shape(x,defaults)&&/^[\w.-]{1,24}$/.test(x.version)&&a[0]==='ptoks'&&a[1]==='trios'&&eq([...a].sort(),[...defaults.shelves.home_order].sort())&&Number.isInteger(s.phone_count)&&num(s.phone_count,6,8)&&Object.values(s.periods).every(k=>['d','w','m'].includes(k))&&s.periods.memes==='d'
 &&num(r.length,1,4)&&r.every(y=>y.length===2&&safe(y[0])&&tokens(y[1])&&y[1].split(' ').length===3&&new Set(y[1].split(' ')).size===3)&&Object.values(p.companions).every(tokens)&&p.split.length===3&&p.split.every((v,i)=>Number.isInteger(v)&&num(v,i?20:40,i?40:60))&&p.split.reduce((x,y)=>x+y,0)===100&&p.default_notional===100&&num(p.home_friction_cap,100,102)
 &&num(c.volume_rising,1.125,1.875)&&num(c.heavy_buying,.525,.875)&&num(c.whales_long,.525,.875)&&Number.isInteger(c.max_per_opening_five)&&num(c.max_per_opening_five,0,3)&&num(q.trade_floor,25,150)&&Number.isInteger(q.length)&&num(q.length,8,16)&&num(n.trigger,.03,.08)&&[50,100].includes(n.target)&&ui.confirm_seconds===6&&Object.values(copy).every(safe)
 }catch{return false}
}
function freeze(x){if(x&&typeof x==='object'){Object.values(x).forEach(freeze);Object.freeze(x)}return x}
function active(){
 let x=globalThis.__wlSettings;
 try{
 if(valid(x))sessionStorage.setItem('wl12.'+x.version,sessionStorage.getItem('wl12.'+x.version)||JSON.stringify(x));
 if(valid(x)){const y=JSON.parse(sessionStorage.getItem('wl12.'+x.version));if(valid(y))return y}
 }catch{}
 return valid(x)?x:defaults
}
export const FORMULA=freeze(active());
export function logUX(event){try{
 const k='wl11.events',l=JSON.parse(localStorage.getItem(k)||'[]');
 localStorage.setItem(k,JSON.stringify([...l.slice(-199),{event,version:FORMULA.version,time:Date.now()}]))
}catch{}}
