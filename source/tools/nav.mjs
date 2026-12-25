// Only closed, observed buckets. Preserve missing hours as breaks in the path.
import fs from 'node:fs';
export function ingest(){
 const read=n=>JSON.parse(fs.readFileSync('gen/'+n+'.json')), snap=read('ptok-nav'), facts=read('market-facts');
 fs.writeFileSync("gen/marks.json",JSON.stringify(Object.fromEntries(Object.entries(snap.tokens).map(([id,c])=>[id,c.windows]))));
 const pack={t:{},at:snap.capturedAtSec*1000,source:'Ensemble · Dec 25 · Hourly NAV'};
 for(const sym of ['iVOL','VOL','BULL','BEAR','iBULL','iBEAR']){
  const x=snap.tokens[sym];
  if(x?.symbol!==sym)throw Error('Missing token facts '+sym);
  const {navPerShareUsd:nav,vaultSizeUsd:size,asOfIso:date}=x.current;
  const [d1,d7,d30,since]=['1D','7D','30D','sinceSep30'].map(w=>x.windows[w].changePct);
  if(![d1,d7,d30,since,nav,size].every(Number.isFinite)||size<=0||nav<=0)throw Error('Bad NAV '+sym);
  facts[sym]={value:{size,mark:[nav,d1,d30,since],d7},source:x.sources.metrics,date,expires_at:'2026-12-26T00:00:00Z'};
  const h=(x.hourly||[]).filter(v=>v.observed&&Number.isFinite(v.close)&&v.close>0).map(v=>[v.hourStartSec*1000,v.close]);
  if(h.some(([t],i)=>!Number.isFinite(t)||i&&t<=h[i-1][0]))throw Error('Unordered history '+sym);
  pack.t[sym]={nav,d1,h};
 }
 fs.writeFileSync('gen/market-facts.json',JSON.stringify(facts,null,2)+'\n');
 fs.writeFileSync('gen/ptok.json',JSON.stringify(pack));
}
