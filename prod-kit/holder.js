// Raw share of the supply. Do not interpret a known address as an insider.
const valid=n=>Number.isFinite(n)&&n>=0&&n<=100;
export function concentration(detail,catalog){
 const pct=valid(detail)?detail:valid(catalog)?catalog:null;
 if(pct===null)return null;
 const label=pct<30?'Spread out':pct<50?'Somewhat concentrated':'Concentrated';
 return {pct,label,source:valid(detail)?'detail':'catalog',text:'Top 10 · '+pct.toFixed(2)+'% · '+label};
}
// All amounts and room in whole USD. Recheck against the destination at commit.
// Preserve the actual three addresses, never refill with a lower-ranked coin.
export function sizePack(legs,budget=100){
 const reject=reason=>({lines:[],reason,total:0});
 if(legs.length!==3||new Set(legs.map(x=>x.id)).size!==3||legs.some(x=>!x.id||!x.chain||!Number.isFinite(x.weight)||!(x.weight>0)))return reject('Three distinct holdings with known weights are needed.');
 if(!Number.isInteger(budget)||budget<15||budget>100)return reject('Choose a pack of $15 to $100.');
 const unknown=legs.find(x=>![x.room,x.depth,x.inCart??0].every(v=>Number.isFinite(v)&&v>=0));
 if(unknown)return reject(unknown.sym+' · Pool depth or order room unavailable.');
 const sum=legs.reduce((n,x)=>n+x.weight,0);
 let reason='';
 for(let total=budget;total>=15;total--){
  let left=total;
  const lines=legs.map(({id,chain,weight},i)=>{
   const usd=i===2?left:Math.round(total*weight/sum);left-=usd;return {id,chain,usd}
  });
  const i=legs.findIndex((x,j)=>Math.min(x.room,x.depth)<10*(lines[j].usd+(x.inCart??0)));
  if(i!==-1){
   const x=legs[i],max=Math.max(0,Math.floor(Math.min(x.room,x.depth)/10)-(x.inCart??0));
   if(!reason)reason=x.sym+' on '+x.chain+' · $'+budget+' pack too large. Up to $'+max+' more of '+x.sym+' fits the 10× liquidity check.';
   continue;
  }
  if(lines.some(x=>x.usd<5))continue;
  return {lines,total,reason}
 }
 return reject(reason||'Each leg needs at least $5 and 10× order room.');
}
