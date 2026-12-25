import './opening-shelf.js';
import {FORMULA as F} from './config.js';
import {roomOn} from './money.js';
// Shared by the initial storefront, category programs, table and blocks.
import {coins,stockOf,CHAINS} from './data.js';
import {S} from './state.js';
const niche=new Set(['lending','ai-agents','perp-dexs','hyperevm','robinhood','layer-2']);
const liquidity=c=>(c.pool||0)+.05*(c.vol||0);
const volume=(a,b)=>(b.vol||0)-(a.vol||0)||(b.pool||0)-(a.pool||0)||a.id.localeCompare(b.id);
function tickers(list){
 const best=new Map();
 for(const c of list){
  const key=c.sym.toUpperCase(),old=best.get(key);
  if(!old||liquidity(c)>liquidity(old)||liquidity(c)===liquidity(old)&&c.id<old.id)best.set(key,c);
 }
 return best.size===list.length?list:list.filter(c=>best.get(c.sym.toUpperCase())===c&&best.delete(c.sym.toUpperCase()));
}
// Name equivalents in this catalogue. Separate leveraged and inverse instruments
// from common shares. The keys describe assets, never preferred listings.
const names=new Map([
 ['microstrategy','strategy'],['circle internet group','circle'],['robinhood markets','robinhood'],
 ['invesco qqq trust','invesco qqq etf'],['nasdaq','invesco qqq etf'],
 ['sp500','spdr s p 500 etf'],['spdr s p 500 etf trust','spdr s p 500 etf'],
 ['strategy pp variable','strategy stretch preferred'],
 ['semicon bull 3x etf','direxion daily semi bull 3x etf'],
 ['direxion semiconductor bear 3x etf','direxion daily semi bear 3x etf']
]);
export function stockKey(c){
 const raw=stockOf(c)?.n||c.name.replace(/\s+(?:\([^)]*(?:securities|tokenized[^)]*)\)|xstock|tokenized stock \([^)]+\)|• .+ token)$/i,'');
 const n=raw.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()
  .replace(/ (inc|corporation|corp|pbc|ltd|class [ab])$/,'');
 return names.get(n)||n||c.id;
}
function companies(list){
 const best=new Map();
 for(const c of list)if(c.stock){
  const key=stockKey(c),old=best.get(key);
  if(!old||volume(c,old)<0)best.set(key,c);
 }
 return best.size?list.filter(c=>!c.stock||best.get(stockKey(c))===c):list;
}
export const uniqueSymbols=list=>companies(tickers(list));
export const sameListingGroup=(a,b)=>a.sym.toUpperCase()===b.sym.toUpperCase()||a.stock&&b.stock&&stockKey(a)===stockKey(b);
export const isStable=c=>c.aisle==='stable'||c.pegged||c.cats.includes('stablecoins');
export function isEligibleHero(c,{page='home',viewOnly=false}={}){
 if(!c||c.id==='test-3'||c.px==null||c.hp||c.fails||S.declines?.[c.id]||(!c.line&&!(c.days>=7)))return false;
 if(c.stock ? !viewOnly||!['stocks','rwa'].includes(page) : !c.sale)return false;
 if(c.aisle==='wrapped'||!c.sym||!/^[\x20-\x7e]+$/.test(c.sym))return false;
 return !!isStable(c)===(page==='stablecoins');
}
// Percentage points. Keep the day-only meme sort independent of breakout scoring.
export const momentum=(c,step=F.rank.normal)=>1+Math.min(Math.max(c.d1||0,0),15)/step;
export function breakoutScore(c){
 const pace=Math.min(Math.max(c.x1||1,c.x7||1,1),F.rank.pace);
 return pace*Math.log10(Math.max(1.5,c.vol/1e6))*momentum(c);
}
// The meme day tab uses reported 24h volume and 24h price change. No
// short-window or weekly multiplier is imported into a one-day volume sort.
export const memeDayScore=c=>Math.log10(Math.max(1.5,c.vol/1e6))*momentum(c,F.rank.meme);

// Keep Pass 7 dollar parity and issuer grouping. Stock fill is display-only.
function special(page,group,index){
 const stable=page==='stablecoins';
 const set=group.filter(c=>c.cats.includes(page)&&isEligibleHero(c,{page,viewOnly:true})&&!c.badTop&&c.pool>=(stable?1e6:5e5));
 if(stable){
  const list=tickers(set.filter(c=>c.on&&c.vol>=1e6&&Math.abs(c.px-1)<=.02)).sort(volume);
  // Resolve ambiguous symbols only inside the opening five. Prefer a
  // known instrument by catalog ID, and use volume then depth within that set.
  const known=new Set(['dai','paypal-usd','usds','tether','usd-coin','ethena-usde']);
  for(let i=0;i<Math.min(5,list.length);i++)if(list[i].sym.length===1){
    const j=list.findIndex((c,k)=>k>=5&&known.has(c.id)&&c.bps!==100);
    if(j!==-1)list.splice(i,0,...list.splice(j,1));
  }
  return {list,hits:list.length,stable:true,kinds:list.map(()=>'volume')};
 }
 const scoped=tickers(set.filter(c=>c.d1>=.5&&c.vol>0));
 const hit=c=>c.d1>=1&&c.vol>=F.rank.vol[2]&&(index===2?c.v30>0:index===1?c.x7>=1.15:c.x1>=1.05||c.x7>=1.15);
 const score=c=>index===2?c.v30:index===1?c.x7:breakoutScore(c);
 const list=companies(scoped.filter(hit)).sort((a,b)=>score(b)-score(a)||volume(a,b)),hits=list.length;
 function add(xs,n){for(const c of xs){if(list.length>=n)break;if(!list.some(d=>sameListingGroup(c,d)))list.push(c)}}
 add(scoped.filter(c=>c.d1>=1).sort(volume),5);
 add(scoped.sort(volume),5);
 add(set.filter(c=>c.stock&&c.dex>0).sort((a,b)=>b.dex-a.dex||volume(a,b)),4);
 return {list,hits,kinds:list.map((c,i)=>i<hits?'mover':'fill')};
}
export function breakout(page,group=coins,index){
 const set=group.filter(c=>(c.line&((page==="memes"||page==="solana-memes")?8:[8,1,2][index??0]))&&!S.declines?.[c.id]&&!globalThis.WRank9.blocked(c));
 if(page==='stablecoins'||page==='stocks')return special(page,set,index);
 const meme=page==='memes'||page==='solana-memes';
 const tab=meme?['m5','h1','h6','day'][index??3]:['day','week','month'][index??0];
 const short=['m5','h1','h6'].indexOf(tab);
 const eligible=short>=0?set.filter(c=>c.intra?.[short]!=null&&(short===0||c.intra?.[3]?.length>7)):set;
 const r=globalThis.WRank9.opening(page,eligible,roomOn,tab,60);
 return {...r,kinds:r.slot,hits:r.slot.filter(x=>['network','leader','mover'].includes(x)).length,meme,chain:CHAINS.includes(page)};
}
