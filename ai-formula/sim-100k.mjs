import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {buildRows} from './formula-engine.js';
import {buildPersonalizedStorefront as plan} from '../prod-kit/personalization-engine.js';
const file=s=>new URL(s,import.meta.url),read=s=>JSON.parse(readFileSync(file(s)));
const cfg=read('./storefront-formula-v1.1.json'),legacy=read('./storefront-formula.json');
const {coins,pt}=read('./snapshot.json'),{personas}=read('../inputs/personalization/demo-wallet-personas.json');
assert.equal(personas.length,16);
const catalog=coins.filter(c=>c.sale&&c.line&&c.on&&!c.stock&&!c.blocked&&!c.pegged&&!c.backed&&c.aisle!=='wrapped'&&c.pool>0).map(c=>({...c,dexVol:c.dex,swaps24h:c.buys+c.sells}));
const aliases=Object.entries(legacy.personalization_rules.profile.asset_groups);
const key=s=>aliases.find(([,a])=>a.includes(s.toUpperCase()))?.[0]||s.toUpperCase();
const bySym=new Map(catalog.sort((a,b)=>a.pool-b.pool).map(c=>[c.sym,c]));
const catalogPT=pt.map(c=>({sym:c.sym,ensembleSizeUsd:c.vaultSize}));
const staticPicks=catalog.slice().sort((a,b)=>b.swaps24h-a.swaps24h).slice(0,5);
const staticRows=catalog.slice().sort((a,b)=>b.dex-a.dex).slice(0,10);
const basePacks=legacy.packs.home_packs.map(r=>r.lines.map(([s])=>s));
function options(p){
 const held=new Set(p.holdings.map(h=>key(h.symbol)));
 const a=plan(p,{coins:catalog.filter(c=>!held.has(key(c.sym))),perpTokens:catalogPT},legacy);
 const pref=a.profile;
 const favorites=a.defaultTimeframe==='1h'?['buy','turn','busy','speed']:pref.btcUsd>=120?['size','pool','depth']:pref.homeChain?['venues','flow']:['flow','up'];
 const rows=buildRows(catalog,cfg,{window:a.defaultTimeframe,profile:{...pref,favorites,interests:a.recommendedTokens.slice(0,3).flatMap(t=>bySym.get(t.symbol)?.cats||[])},owned:[...held]});
 const alternatives=rows.slice(0,3).flatMap(r=>r.items.slice(0,4).map(x=>catalog.find(c=>c.id===x.id)));
 const packs=a.recommendedPacks.map(r=>r.lines.map(l=>l.symbol));
 const context={held,interests:new Set(p.holdings.map(h=>h.kind)),chains:new Set(p.holdings.map(h=>h.chain))};
 const order=a.shelfOrder.map(x=>x.key);
 // Guest and legacy shelves respect their actual exposure positions.
 const slot=(s,d)=>!p.connected?d:order.indexOf(s)<0?d:order.indexOf(s)+1;
 return {context,arms:[
  {picks:staticPicks,deep:staticRows,packs:basePacks,lead:'iVOL',pt:3,pack:4},
  {picks:a.recommendedTokens.map(t=>bySym.get(t.symbol)).filter(Boolean).slice(0,5),deep:alternatives,packs:packs.length?packs:basePacks,lead:a.perpTokenUpsell.token||'iVOL',pt:slot('perp_tokens',3),pack:slot('packs',4)}]}
}
const exposures=read('./exposures.json');
const byId=new Map(coins.map(c=>[c.id,c]));
const actual=e=>({
 picks:e.recs.slice(0,5).map(id=>byId.get(id)),
 deep:e.discovery.flatMap(r=>r.coins).map(id=>byId.get(id)).filter(c=>c.sale&&!c.blocked&&!c.stock),
 packs:e.packs,lead:e.lead,pt:e.rows.indexOf('ptoks')+2,pack:e.rows.indexOf('trios')+2
});
const models=personas.map(options);
const N=100000,seed=20261225;
function simulate(sensitivity,variant="captured",initial=seed){
 let seedNow=initial;
 const draw=()=>((seedNow=(Math.imul(seedNow,1664525)+1013904223)>>>0)/4294967296);
 const pairs=personas.map(p=>({id:p.id,A:[0,0,0,0],B:[0,0,0,0]}));
 for(let i=0;i<N;i++){
  const n=i%16,p=personas[n],{arms,context:c}=models[n];
  const [depth,intent,checkout,interest,ptDraw,packDraw,pick,basket,more]=Array.from({length:9},draw);
  const reach=2+Math.floor(depth**2*10),want=pt[Math.floor(interest*pt.length)].sym;
  for(const [j,arm] of (variant==="planner"?arms:variant==="fixed"?fixed[n]:capture[n]).entries()){
   const sample=reach>=8&&more<.5?arm.deep:arm.picks,coin=sample[Math.floor(pick*sample.length)]||staticPicks[0];
   const affinity=Number(c.chains.has(coin.home))+Number(c.interests.has(coin.kind))-2*Number(c.held.has(key(coin.sym)));
   const base=p.connected?.21:.1;
   const interested=intent<base*(1+sensitivity*.14*affinity);
   const has=t=>sensitivity*Number(reach>=t)+(1-sensitivity)*Number(reach>=3);
   const token=ptDraw<.05*has(arm.pt)*(1+sensitivity*(arm.lead===want?.5:0));
   const pack=arm.packs[Math.floor(basket*arm.packs.length)];
   const attach=interested&&pack?.length===3&&packDraw<.095*has(arm.pack)*(1-sensitivity*.55*Number(pack.some(s=>c.held.has(key(s)))));
   const a=pairs[n][j?'B':'A'];
   if(!(interested||token)||checkout>=(p.id==='trouble'?.31:p.connected?.74:.47))continue;
   a[0]+=+interested+Number(token)+3*Number(attach);a[1]+=+token;a[2]+=+attach;a[3]++
  }
 }
 const sum=k=>pairs.reduce((s,p)=>s.map((x,i)=>x+p[k][i]),[0,0,0,0]);
 return {sensitivity,A:sum('A'),B:sum('B'),pairs}
}
const capture=personas.map(p=>[actual(exposures[0]),actual(exposures.find(e=>e.id===p.id))]);
const prior=read('./pass14-exposures.json');
const fixed=capture.map(([a,b],i)=>{
 assert.equal(b.pt,3);assert.equal(b.pack,4);
 const old=actual(prior.find(e=>e.id===personas[i].id));
 return [a,{...b,pt:old.pt,pack:old.pack}];
});
for(const [x,y] of capture){for(const z of [x,y])assert(z.picks.length&&z.deep.length&&z.pt>=3&&z.pack>=3)}
const runs=[0,.5,1].map(x=>simulate(x));
const planner=simulate(1,'planner'),ablation=simulate(1,'fixed');
assert.deepEqual(runs[0].A,runs[0].B);
const f=(v,n=3)=>v.toFixed(n),pct=x=>f(x*100,2)+'%';
function row(label,a,n){return '| '+label+' | '+a[3]+' | '+a[0]+' | '+f(a[0]/n,5)+' | '+a[1]+' | '+pct(a[1]/n)+' | '+a[2]+' | '+pct(a[2]/a[3])+' |'}
const head='| Arm | Orders | Fills | Fills / visitor | Ensemble buyers | Conversion | Packs | Attach |\n|---|---:|---:|---:|---:|---:|---:|---:|';
const main=runs.at(-1),tables=[row('A · static',main.A,N),row('B · personalized',main.B,N)].join('\n');
const delta=main.B.map((v,i)=>v-main.A[i]);
const replication=Array.from({length:40},(_,i)=>{
 const seed2=seed+i+1,{A,B}=simulate(1,'captured',seed2);
 return [seed2,A[1],B[1],B[1]-A[1],B[0]-A[0],B[2]/B[3]-A[2]/A[3]]
});
const wins=j=>replication.filter(x=>x[j]>0).length;
const mean=j=>replication.reduce((a,x)=>a+x[j],0)/replication.length;
writeFileSync(file('seed-check.csv'),['seed,static_ensemble_buyers,personalized_ensemble_buyers,delta_buyers,delta_fills,delta_pack_attach_fraction',...replication.map(r=>r.join(','))].join('\n')+'\n');
const report=`# Pass 16 · 100,000 paired synthetic visits

**Scenario test only.** No observed shopper behavior, executed orders or evidence of causal lift. Each of the 100,000 virtual visitors sees both arms with the same random draws. There are 200,000 evaluations per scenario. Sixteen supplied personas contribute exactly 6,250 pairs apiece. This equal mix is a stress test.

## Main scenario

${head}
${tables}

The model changes filled lines by ${delta[0]}, Ensemble buyers by ${delta[1]} and attached packs by ${delta[2]}. A completed swap is one settled line in a simulated order. A three-pack adds three lines. Conversion divides visitors with an Ensemble fill by all visitors. Attach divides orders containing a pack by all settled orders. One order maximum per visitor.

## What happens if only shelf positions change?

${head}
${row('B · current positions 3 and 4',main.B,N)}
${row('B · earlier Pass 14 positions',ablation.B,N)}

Here the personalized picks stay fixed. Only the token and pack shelves move to third and fourth. This isolates the modeled effect of early reach. The current layout pins both slots. The second row replays prior positions, holding all other inputs fixed. The narrow margin of 29 Ensemble buyers over static is simulation noise-sensitive, and warrants a controlled live test. ${exposures.filter(x=>x.rows.indexOf('ptoks')>1).length} of 16 phone layouts show Perp Tokens later than position 3. In this scenario, shelf reach matters more than product matching. Product eligibility, evidence and disclosures must remain constant in any experiment.

## Sensitivity to assumptions

${head}
${runs.flatMap(r=>['A','B'].map(k=>row(k+' · '+pct(r.sensitivity)+' response',r[k],N))).join('\n')}

The null control asserts identical results when the layout response is zero. The sign of a difference is conditional on shopper intent, scroll depth and the assumed penalty for held assets. Do not optimize product defaults using the model alone.

## Does the small Ensemble edge persist?

We kept the primary seed and ran the same model for 40 additional paired cohorts of 100,000 visitors using the next 40 consecutive seeds. [Seed results](seed-check.csv) show every run.

| Metric | Personalized ahead | Mean difference |
|---|---:|---:|
| Fills per visitor | ${wins(4)}/40 | ${f(mean(4)/N,5)} |
| Ensemble buyers per 100,000 | ${wins(3)}/40 | ${f(mean(3),2)} |
| Attached packs per 100 orders | ${wins(5)}/40 | ${f(mean(5)*100,3)} |

Pinning restores the opportunity to see Perp Tokens. The benchmark draws a desired product uniformly from six choices, independent of wallet identity. A guest lead and a wallet-specific lead both match that draw one time in six in expectation. Equal shelf positions therefore remove the systematic reach penalty. The primary seed's 29-buyer advantage does not establish a preference effect. Measure wallet affinity in a randomized content test with the same position and disclosures.

## Independent planner run

${head}
${row('A · generic ranking',planner.A,N)}
${row('B · rule plan',planner.B,N)}

The first exploratory benchmark ran the pure rules using raw planner slot indices, three configured guest packs and a basic volume list. It measured planned positions before the phone adapter inserted Popular and Keep shopping. The primary result above replaces these assumptions with the layouts actually rendered by the browser.

## Method and inputs

- Run **node ai-formula/sim-100k.mjs** with Node 22 or later. Seed ${seed}. The 32-bit recurrence and all coefficients are in this file. Repeated runs overwrite only the two reports.
- A freezes the guest storefront for everyone. B uses the exact 16 personalized phone layouts captured in exposures.json by evidence/collect-exposures.cjs. The capture runs the bundled formula and personalization modules and records the first 12 Popular IDs, 49 packs across profiles, actual shelf positions, preferred Ensemble products and the first three deeper rows for each persona. The model does not simulate wallet signatures, actual reach, on-chain execution, retention, rejection or refunds. The planner control separately re-runs buildRows and buildPersonalizedStorefront with the included snapshot.
- The model samples one of five picks. Reach is 2 + floor(10 × U²). At reach 8 or deeper, half of shoppers sample a deeper row instead. Spot intent starts at 21% connected and 10% disconnected. Each matching chain or asset kind adds 14% relative to intent. Existing ownership removes 28% relative. These are modeling choices.
- A reachable token shelf has a 5% modeled selection probability, multiplied by 1.5 for a match to a uniformly sampled preferred token. A pack needs spot intent, shelf reach and a 9.5% draw, reduced by 55% on ownership overlap. A shared completion draw uses 74% connected, 47% guest and 31% for recovery. Sensitivity interpolates the fit terms and actual shelf exposure with a common third-slot control.
- The Dec 23 snapshot, Dec 25 Ensemble data, persona definitions and pack recipes are inputs. All response probabilities are hypothetical. No external analytics were used.

## Captured program

| Persona | Window | First three deeper rows | Lead | Perp Tokens position | Pack position |
|---|---|---|---|---:|---:|
${exposures.map(e=>'| '+[e.id,e.window,e.discovery.map(x=>x.id).join(', '),e.lead,e.rows.indexOf('ptoks')+2,e.rows.indexOf('trios')+2].join(' | ')+' |').join('\n')}

## Persona slices

${head}
${main.pairs.flatMap(x=>['A','B'].map(k=>row(x.id+' · '+k,x[k],N/16))).join('\n')}

## Decision rule

Instrument eligible impressions, unique cart additions, explicit leverage acknowledgement, settled fills, partials and refunds with one random assignment per shopper. Report pack attach and completion beside unique buyers and adverse outcomes. Hold eligibility, disclosures, limits and prices constant. Compare on settled outcomes only after enough real observations. The simulator supplies no evidence that a particular token is suitable.
`;
writeFileSync(file('SIM-100K-REPORT.md'),report);
writeFileSync(file('sim-100k-results.json'),JSON.stringify({seed,N,runs,planner,ablation},null,2)+'\n');
console.log(tables)
