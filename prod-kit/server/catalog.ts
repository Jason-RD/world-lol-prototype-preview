import raw from '../source/gen/coins.json';
import ext from '../source/gen/extended.json';
import moves from '../source/gen/moves.json';
import {buildRows} from '../formula-engine.js';
import settings from '../storefront-formula-v1.1.json';
export const stamp=raw.at;
type Data=Record<string,any>;
const tapes:Data=moves;
const catalog:Data[]=raw.rows.map((row,i)=>{
 const c:Data=Object.fromEntries(raw.col.map((k,j)=>[k,row[j]]));
 ext.keys.forEach((k,j)=>c[k]=ext.rows[i][j]);
 c.home=raw.chains[c.home];c.chains=c.chains.map((j:number)=>raw.chains[j]);c.cats=c.cats.map((j:number)=>raw.slugs[j]);
 if(!c.stock)c.cats=[...new Set([...c.cats,...c.chains])];
 if(c.id==='ethereum-name-service')c.cats=c.cats.filter((k:string)=>k!=='gaming');
 const t=tapes[c.id];c.m5=t?.[0];c.h1??=t?.[1];c.h6=t?.[2];
 const a=t?.[3];
 if(a?.length===25&&a.every((n:number)=>Number.isFinite(n)&&n>0)&&Math.abs(100*(a[24]/a[20]-1)-t[1])<.005&&Math.abs(100*(a[24]/a[0]-1)-t[2])<.005)c.m15=100*(a[24]/a[23]-1);
 c.flags=c.flags.map((j:number)=>raw.flags[j]);
 if(c.top10>100)c.top10=null;
 return c
}).filter(c=>c.id!=='test-3'&&c.line&&!c.hp&&!c.flags.some((s:string)=>['honeypot','rug','rugPull','sellFailed'].includes(s)));
export const categories=new Set<string>(catalog.flatMap(c=>c.cats));
export function category(slug:string,window:string){
 const meme=['memes','solana-memes'].includes(slug);
 const allowed=meme?['5m','15m','1h','6h','24h','1d','7d','30d']:['1h','1d','24h','7d','30d'];
 if(!categories.has(slug)||!allowed.includes(window))return null;
 const list=catalog.filter(c=>c.cats.includes(slug)&&(slug==='stocks'||!c.stock)&&(window!=='15m'||Number.isFinite(c.m15)));
 const rows=buildRows(list,settings,{window});
 const ids=new Set(rows.flatMap((r:{items:{id:string}[]})=>r.items.map((x:{id:string})=>x.id)));
 const assets=list.filter(c=>ids.has(c.id)).map(({id,sym,name,px,home,stock})=>({id,sym,name,px,home,viewOnly:!!stock}));
 return {snapshot:stamp,slug,window,assets,rows,mode:'demo'}
}
