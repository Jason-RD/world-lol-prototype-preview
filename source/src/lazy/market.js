// Data-heavy views load only on demand. A null window is never a zero.
import {rankRow,FORMULA,CHAIN_CATS,listingOn,routeNote,sameListingGroup,breakout,breakoutScore,isEligibleHero,uniqueSymbols,lensCat,S,ACT,coins,byId,scope,esc,t,go,pic,ico,CHAIN,whaleOf,price,usd,big,nm,href,tile,isMeme,PROGRAM,RULES,CATS,SUBS,draw,fit,actIsle,lines,catOf,spanFor,save,visit} from '../core/api.js';
import moves from '../../gen/moves.json';
import ext from '../../gen/extended.json';
import {DEX} from '../shared/dex.js';
coins.forEach((c,i)=>{c.intra=moves[c.id];c.m5=c.intra?.[0];c.h6=c.intra?.[2];
 // Only six-hour series with four observations per hour and matching endpoints.
 const tape=c.intra?.[3],same=(a,b)=>Number.isFinite(b)&&Math.abs(a-b)<.005;
 if(tape?.length===25&&tape.every(n=>Number.isFinite(n)&&n>0)&&same(100*(tape[24]/tape[20]-1),c.intra[1])&&same(100*(tape[24]/tape[0]-1),c.h6))c.m15=100*(tape[24]/tape[23]-1);
 ext.keys.forEach((key,j)=>{if(!['x1','x7','v1','v7','v30'].includes(key))c[key]=ext.rows[i][j]});if(Number.isFinite(c.h1)){c.intra??=[null,null,null,null];c.intra[1]??=c.h1}c.tx=c.buys!=null&&c.sells!=null?c.buys+c.sells:null;let z=whaleOf(c);c.lean=z?.sum?z.long/z.sum:null;c.delta=c.d1!=null&&c.d7!=null?c.d1-c.d7/7:null;c.floatRatio=c.fdv>0&&c.mcap!=null?c.mcap/c.fdv:null});
const num=x=>Number.isFinite(x),fmt=x=>num(x)?big(x):'—',count=x=>num(x)?big(x,''):'—',pct=x=>num(x)?(x>=0?'+':'')+x.toLocaleString('en-US',{maximumFractionDigits:2})+'%':'—',ratio=x=>num(x)?x.toFixed(2)+'×':'—';
const dollar=['vol','mcap','fdv','v1','v7','v30','pool','fees30','tvl','rev30','dex','usd_m5','usd_h1','usd_h6','usd_h24','whale_usd','network_tvl'];
const pp=['flow','lean','floatRatio'];
const txt=(c,k)=>dollar.includes(k)?fmt(c[k]):['x1','x7','pace_m5','pace_h1','pace_h6','tvm'].includes(k)?ratio(c[k]):pp.includes(k)?Math.round(100*c[k])+'%':['d1','d7','d30','delta','h1'].includes(k)?pct(c[k]):k==='age'?Math.round(c.age)+'d':count(c[k]);
const spec=[
 ['vol','Volume-weighted breakouts','Positive moves ranked by volume and daily or weekly pace. Gaps filled by 24h volume.',c=>isEligibleHero(c)&&c.d1>=.5&&c.pool>=25e4,'24h vol'],
 ['x7','A faster week','7-day average ÷ preceding 30-day average. Baseline ≥ $100 and ratio > 1.',c=>c.x7>1,'volume'],
 ['v1','One-day pool leaders','Last complete day in a tracked pool, USD.',null,'in pool'],
 ['v7','Seven days of demand','Total tracked volume over 7 complete days.',null,'traded'],
 ['v30','Monthly volume leaders','Sum of 30 complete days in the tracked pool.',null,'traded'],
 ['v7','Sustained activity','At least 3 daily increases in 6, last 3 days above prior 4 on average. Rank by 7-day pool volume.',c=>c.rising,'traded'],
 ['vol','Most traded today','Reported 24-hour volume across venues.',null,'volume'],
 ['d1','Day runners','Positive 24H price moves, highest first.',c=>c.d1>0,'in 24H'],
 ['d7','Weekly breakouts','Positive 7D and 24H move, ranked by 7D.',c=>c.d7>0&&c.d1>0,'in 7D'],
 ['d30','Thirty-day movers','Largest 30D price changes.',null,'in 30D'],
 ['flow','Buy pressure','Buy count ÷ total trades, at least 100 trades.',c=>c.tx>=100,'buys'],
 ['tx','Busy markets','Recorded buys plus sells in the last 24 hours.',null,'trades'],
 ['pool','Deep pools','Reported liquidity in USD across covered pools.',null,'liquidity'],
 ['mcap','Largest by market cap','Circulating value in USD.',null,'cap'],
 ['tvm','Heavy turnover','24h volume ÷ market cap.',null,'turnover'],
 ['venues','Venue reach','Count of chain and DEX combinations.',null,'venues'],
 ['holders','Broad ownership','Holder count on the checked network.',null,'holders'],
 ['age','First pools','Age of the oldest observed pool. Youngest first.',null,'observed',1],
 ['age','Year-old pools','Observed pool age ≥ 365 days.',c=>c.age>=365,'observed'],
 ['lean','Whales leaning long','Long dollars ÷ all open dollars, minimum $1M open, above 55%.',c=>c.lean>=.55&&whaleOf(c)?.sum>=1e6,'long'],
 ['fees30','Fees in use','DefiLlama fees over 30 days.',null,'fees'],
 ['tvl','Protocol liquidity','Reported total value locked by protocol.',null,'TVL'],
 ['rev30','Protocol revenue','Reported revenue over 30 days.',null,'revenue'],
 ['delta','Accelerating today','24H move minus one seventh of the 7D move, in percentage points.',c=>c.delta>0,'gap'],
 ['dex','On-chain volume','24-hour DEX volume in dollars.',null,'DEX vol'],
 ['buys','Most buys','Count of observed buys in 24h.',null,'buys'],
 ['sells','Most sells','Count of observed sells in 24h.',null,'sells'],
 ['d1','Pullbacks today','24H change, lowest first.',null,'in 24H',1],
 ['d7','Weekly pullbacks','7D change, lowest first.',null,'in 7D',1],
 ['d30','Monthly pullbacks','30D change, lowest first.',null,'in 30D',1],
 ['fdv','Fully diluted scale','Reported fully diluted valuation.',null,'FDV'],
 ['floatRatio','Circulating share','Market cap ÷ FDV for nonzero valuations.',null,'of FDV'],
 ['vol','Smaller names trading','24h volume, excluding the ten largest by market cap.',c=>c.rank>10,'volume'],
 ['d7','Seven-day direction','7D change, highest first.',null,'in 7D'],
 ['d1','One-day direction','24H change, highest first.',null,'in 24H'],
 ['vol','Turnover below $1B','Volume for assets with positive cap below $1 billion.',c=>c.mcap>0&&c.mcap<1e9,'volume'],
 ['mcap','Small caps first','Positive market caps, lowest first.',c=>c.mcap>0,'cap',1],
 ['tvm','Low turnover','24h volume ÷ market cap, lowest first.',null,'turnover',1],
 ['d1','Big reversals','Positive day after a negative week.',c=>c.d1>0&&c.d7<0,'in 24H'],
 ['vol','Broad networks','Volume for assets with two or more listed networks.',c=>c.chains.length>1,'volume'],
 ['d30','Small moves','Absolute 30-day change, smallest first.',null,'in 30D',1,c=>Math.abs(c.d30)],
 ['d7','Steady week','Absolute 7-day change, smallest first.',null,'in 7D',1,c=>Math.abs(c.d7)],
 ['d1','Steady day','Absolute one-day change, smallest first.',null,'in 24H',1,c=>Math.abs(c.d1)],
 ['vol','Thin activity','Positive reported volume, smallest first.',c=>c.vol>0,'volume',1],
 ['fdv','Lower valuations','Positive FDV, smallest first.',c=>c.fdv>0,'FDV',1],
 ['vol','Whale coverage','24h volume where HeyZibi has a corresponding market.',c=>whaleOf(c)?.sum>0,'volume'],
 ['mcap','With 30-day history','Largest market cap with a known monthly change.',c=>num(c.d30),'cap'],
 ['vol','Two positive periods','24h volume when both the 7D and 30D changes are positive.',c=>c.d7>0&&c.d30>0,'volume'],
 ['vol','Two negative periods','24h volume when both 7D and 30D changes are negative.',c=>c.d7<0&&c.d30<0,'volume'],
 ['mcap','High activity share','Market cap where volume exceeds 1% of cap.',c=>c.tvm>.01,'cap'],
];
const short=[['pace_m5','5m surges','5m volume rate ÷ preceding 55m rate.',null,'5m pace'],['pace_h1','A busy hour','1h rate ÷ preceding 5h rate.',null,'1h pace'],['pace_h6','Six-hour heat','6h rate ÷ preceding 18h rate.',null,'6h pace'],['usd_m5','Last five minutes','5m volume on matched pools.',null,'5m vol'],['trade5','Five-minute trades','Recent transactions on matched pools.',null,'trades'],['usd_h1','Hourly leaders','1h volume on matched pools.',null,'1h vol'],['usd_h6','Six-hour leaders','6h volume on matched pools.',null,'6h vol'],['usd_h24','Full-day leaders','24h volume on matched pools.',null,'24h vol']];
const rules={};
[...spec,...short].forEach(([field,name,filter,test,unit,asc,sort],i)=>{
 const id='pulse'+i;
 RULES[id]={market:true,t:'row.'+id+'|'+name,y:'row.'+id+'.y|'+filter+(asc?'':' Highest first.'),span:field==='d7'?'w':field==='d30'?'m':'d',f:c=>c.id!=='test-3'&&c.px!=null&&num(c[field])&&(!test||test(c)),s:c=>(asc?-1:1)*(sort?sort(c):c[field]),h:c=>txt(c,field)+' '+unit};
});
// Keep the raw short-window rows available below the guarded lead.
const lead=page=>breakout(page).list;
Object.assign(RULES.pulse0,{lead,s:breakoutScore,y:'row.pulse0.y|The largest eligible listings, then movers by volume and pace.'});
RULES.networkLeaders={...RULES.pulse0,t:'row.networkLead|Network movers',y:'row.networkLead.y|Network leaders and movers that can land here.'};
RULES.memeLeaders={...RULES.pulse0,t:'row.memeLead|24h meme movers',y:'row.memeLead.y|By 24h volume and price change, with at least $500K in pools.'};
RULES.usdLeaders={...RULES.pulse0,t:'row.usdLead|Most liquid USD stables',y:'row.usdLead.y|Within 2¢ of $1, with $1M+ traded and $1M+ in pools. By 24h volume.',h:c=>big(c.pool)+' in pools'};
for(let key of [...Object.keys(CATS),...Object.keys(SUBS)]){
 let set=scope(key),P=PROGRAM[key];if(!P)continue;
 const plan=FORMULA.rows;
 const fav=isMeme(key)?short.map((_,i)=>i+spec.length):plan.priority[key]||[];
 // Skip sparse default rows instead of passing off unrelated assets as matches.
 // Once the user narrows a row, keep their actual result count (including zero).
 const seq=[...new Set([...fav,...spec.map((_,i)=>i)])].map(i=>'pulse'+i)
  .filter(id=>id!=='pulse0'&&RULES[id]&&uniqueSymbols(rankRow(id,set)).length>=plan.minimum);
 seq.unshift(CHAIN_CATS.includes(key)?'networkLeaders':isMeme(key)?'memeLeaders':key==='stablecoins'?'usdLeaders':'pulse0');
 const fresh=seq.length>plan.limit?seq.slice(1,plan.limit+1):seq.slice(0,plan.limit);rules[key]=fresh;P.more=[...new Set([...P.on,...P.more,...seq.filter(id=>!fresh.includes(id))])];P.more=P.more.filter(id=>!fresh.includes(id));P.on=fresh;P.span=FORMULA.shelves.periods[key]||'d';
}
const conf=k=>S.market?.[k]||{};
const flows=c=>c.flow==null?'—':`<b class="m-pressure"><i style="width:${100*c.flow}%"></i></b>${Math.round(c.flow*100)}% buys`;
const ink=x=>`<span class="${x>0?'m-up':x<0?'m-down':''}">${pct(x)}</span>`;
const cell=(name,v)=>`<span><small>${name}</small><b>${v}</b></span>`;
const tag=(c,page)=>`<button class="m-icon" ${go('qv.open',c.id)} data-look="${c.id}" aria-label="Quick View ${esc(c.sym)}">${pic(c,32,{on:listingOn(c)})}</button><a href="#/coin/${c.id}"><b>${esc(c.sym)}</b><small>${esc(nm(c))}</small></a>`;
const net=c=>esc(routeNote(c)||[CHAIN[listingOn(c)]||c.chains.map(x=>CHAIN[x]).join(' · '),DEX[c.top]||(!c.top||c.top.startsWith('0x')?'':c.top)].filter(Boolean).join(' · ')||'—');
const actions=c=>`<div class="m-actions">${actIsle(c.id)}${c.sale&&!globalThis.WRank9.blocked(c)&&!c.stock&&!S.declines?.[c.id]?`<button class="m-primary" ${go('direct',c.id)}>Buy Now</button>`:''}</div>`;
const pills=(k,list,value)=>list.map(([key,label])=>`<button ${go('mx',k+'|'+key)} aria-pressed="${key===value}">${label}</button>`).join('');
function board(k,all){
 const m=isMeme(k),a=conf(k),sort=a.sort||(k==='search'?'match':'leaders'),period=m?['5m','1h','6h','24h']:['24H','7D','30D','1H'],fld=m?['m5','h1','h6','d1']:['d1','d7','d30','h1'];
 let l=[...new Set(all)].filter(c=>(!a.net||c.chains.includes(a.net))&&(!a.only||({busy:c.vol>=1e6,pass:c.sale&&!globalThis.WRank9.blocked(c)&&!c.stock&&!S.declines?.[c.id],buys:c.flow>.55,hot:c[m?'pace_m5':'x1']>1,whales:c.lean>=.55,deep:c.pool>=1e6})[a.only]));
 const page=k==='home'&&lensCat()||k;
 // A ticker search can resolve to unrelated contracts. Keep the strongest on the grid.
 const exact=k==='search'&&!S.display?l.filter(c=>!c.stock&&c.sym.toUpperCase()===(S.route.q.q||'').trim().replace(/^\$/,'').toUpperCase()):[];
 if(sort==='leaders'&&k==='home'&&(globalThis.P13?.sniper()||!m&&S.times.home===3)){const j=!m?1:S.times.home??1;l=l.filter(c=>j===3||c.intra?.[j]!=null).sort((a,b)=>(j===3?b.vol-a.vol:((b[['usd_m5','usd_h1','usd_h6'][j]]||0)-(a[['usd_m5','usd_h1','usd_h6'][j]]||0)))||b.vol-a.vol||a.id.localeCompare(b.id));l=uniqueSymbols(l)}else if(sort==='leaders'){
  const pool=!a.only&&!a.net?globalThis.W.coins:l;
  const opening=breakout(page,pool,S.times[page]??(m?3:Math.max(0,['d','w','m'].indexOf(FORMULA.shelves.periods[page])))).list;
  const chainCap=CHAIN_CATS.includes(page)&&opening.slice(0,5).some(c=>c.bps===100);
  const tail=uniqueSymbols(l.filter(c=>!opening.some(x=>sameListingGroup(x,c))));
  l=[...opening,...tail.sort((a,b)=>(chainCap?Number(a.bps===100)-Number(b.bps===100):0)||Number(!!b.on)-Number(!!a.on)||b.vol-a.vol)];
  if(a.asc)l.reverse();
 }else if(k!=='search')l=uniqueSymbols(l);
 else {const distinct=new Set(uniqueSymbols(l.filter(c=>!c.stock)));l=l.filter(c=>c.stock||distinct.has(c))}
 if(sort!=='match'&&sort!=='leaders')l.sort((x,y)=>!num(x[sort])&&!num(y[sort])?(y.vol||0)-(x.vol||0):!num(x[sort])?1:!num(y[sort])?-1:(a.asc?-1:1)*(y[sort]-x[sort])||x.id.localeCompare(y.id));
 const n=a.n||(k==='home'&&S.look.light?8:24), shown=l.slice(0,n);
 const opts=[...(k==='search'?[['match','Best match']]:[['leaders',page==='stablecoins'?'Liquid USD':'Leaders']]),...(m?[['pace_m5','5m pace'],['pace_h1','1h pace'],['pace_h6','6h pace'],['usd_h24','24h pool vol']]:[['x1','24H spike'],['x7','7D spike'],['v30','30D leaders']]),['vol','Volume'],['flow','Buy pressure'],['mcap','Market cap'],['age','Age']];
 const ctr=`<div class="m-controls"><div class="m-rail">${pills('sort',opts,sort)}${sort!=='match'?`<button ${go('mx','dir|flip')}>${a.asc?'↑ Low first':'↓ High first'}</button>`:''}</div><div class="m-rail"><select aria-label="Filter by network" data-on="mnet"><option value="">All networks</option>${Object.entries(CHAIN).filter(([x])=>x!=='arbitrum').map(([v,t])=>`<option value="${v}" ${a.net===v?'selected':''}>${t}</option>`).join('')}</select>${pills('only',[['busy','$1M+ volume'],['deep','$1M+ liquidity'],['hot','Spiking'],['buys','55%+ buys'],['whales','Whales long'],['pass','Can add']],a.only)}<b>${l.length} matches</b>${a.only||a.net||a.sort||a.asc?'<button data-act="mx" data-a="reset|">Reset</button>':''}</div></div>`;
 const wh=c=>num(c.lean)?(100*c.lean).toFixed(0)+'% long':'—',vol=c=>fmt(m?c.usd_h24:c.vol),sp=c=>ratio(c[m?'pace_m5':'x1']),age=c=>num(c.age)?Math.floor(c.age)+'d':'—';
 const active=(m?['m5','h1','h6','d1']:['d1','d7','d30','h1'])[S.times[page]??(m?3:Math.max(0,['d','w','m'].indexOf(FORMULA.shelves.periods[page])))]; const fields=[['px','Price',c=>price(c.px)],...fld.map((f,i)=>[f,period[i],c=>ink(c[f])]).sort((a,b)=>(b[0]===active)-(a[0]===active)),[m?'usd_h24':'vol',m?'Pool 24h':'Volume 24H',vol],[m?'pace_m5':'x1',m?'5m pace':'24H spike',sp],...(m?[['usd_m5','Vol 5m',c=>fmt(c.usd_m5)],['pace_h1','1h pace',c=>ratio(c.pace_h1)],['pace_h6','6h pace',c=>ratio(c.pace_h6)]]:[['x7','7D spike',c=>ratio(c.x7)],['v30','Pool 30D',c=>fmt(c.v30)]]),['flow','Pressure',flows],['tx','Txns 24h',c=>count(c.tx)],['','Makers',()=> '—'],['pool','Liquidity',c=>fmt(c.pool)],['mcap','Cap',c=>fmt(c.mcap)],['fdv','FDV',c=>fmt(c.fdv)],['age','Pool age',age],['','Route',net],['lean','HeyZibi',wh],['tvl','TVL',c=>fmt(c.tvl)],['fees30','Fees 30D',c=>fmt(c.fees30)]];
 // The visible phone columns land with the wallet change. Remaining horizontal columns and rows hydrate with the offscreen shelves.
 if(k==='home'&&S.look.light&&S.display===1)fields.splice(2);
 let body=!shown.length?'<p class="m-panel">No matches. Try a wider filter.</p>':!S.display?`<div class="m-grid">${shown.map(c=>tile(c,{span:'d',hook:big(c.vol)+' vol · all venues'})).join('')}</div>`:S.display===1?`<div class="m-table" tabindex="0" role="region" aria-label="Scrollable coin data"><table><thead><tr><th>Coin</th>${fields.map(([f,v])=>`<th>${f&&shown.some(c=>num(c[f]))?`<button ${go('mx','sort|'+f)}>${v} ${f===sort?a.asc?'↑':'↓':'↕'}</button>`:v}</th>`).join('')}<th>Trade · ${usd(S.amt)}</th></tr></thead><tbody>${shown.map(c=>`<tr data-coin="${c.id}"><td><div class="m-name">${tag(c,page)}</div><div class="m-compact">${c.sale&&!c.counsel&&!c.stock&&!S.declines?.[c.id]&&!globalThis.WRank9.blocked(c)?`<button aria-label="Add ${esc(c.sym)}" ${go('add',c.id)}>+</button>`:''}</div></td>${fields.map(([field,,f])=>{const val=f(c);return `<td${field==='px'&&val.length>=14?' class="m-precise"':''}>${val}</td>`}).join('')}<td>${actions(c)}</td></tr>`).join('')}</tbody></table></div>`:
 `<div class="m-blocks">${shown.map(c=>`<article class="m-block" data-coin="${c.id}"><div class="m-name">${tag(c,page)}</div><div class="m-stats">${cell('Spot',price(c.px))}${fld.map((f,i)=>cell(period[i],ink(c[f]))).join('')}${cell('Vol · 24h',vol(c))}${cell(m?'5m pace':'24H spike',sp(c))}${cell('Buys',flows(c))}${cell('Trades',count(c.tx))}${cell('Liquidity',fmt(c.pool))}${cell('Cap / FDV',fmt(c.mcap)+' / '+fmt(c.fdv))}</div>${actions(c)}<div class="m-tail">${net(c)} · Pool ${age(c)} · Makers — · HeyZibi ${wh(c)} · TVL ${fmt(c.tvl)} · Fees ${fmt(c.fees30)}${m?' · 5m vol '+fmt(c.usd_m5)+' · 1h pace '+ratio(c.pace_h1)+' · 6h pace '+ratio(c.pace_h6):' · Week '+ratio(c.x7)+' · Month '+fmt(c.v30)}</div></article>`).join('')}</div>`;
 const alternatives=exact.filter(c=>!l.includes(c)).map(c=>`<section class="m-panel"><h2 class="w-h3">Another contract · ${esc(nm(c))}</h2><p>Same ticker, different listing. Check the network and contract.</p><div class="m-grid">${tile(c,{span:'d',hook:net(c)})}</div></section>`).join('');
 return ctr+`<p class="m-muted">HeyZibi · Hyperliquid, Dec 23, 3 PM MT. DefiLlama fundamentals.</p>`+body+(l.length>n?`<button class="m-outline" ${go('mx','more|')}>Show ${Math.min(24,l.length-n)} more</button>`:'')+alternatives;
}
const apply=(k,v)=>{const page=S.route.name==='c'?S.route.args[0]:S.route.name;let a=conf(page),b={...a,n:24};if(k==='more')b.n=(a.n||24)+24;else if(k==='reset')b={query:a.query};else if(k==='dir')b.asc=!a.asc;else if(k==='sort'){b.sort=v;b.asc=a.sort===v?!a.asc:false}else b[k]=v===a[k]?'':v;
 S.market={...S.market,[page]:b};draw(true)};
ACT.mx=a=>apply(...a.split('|'));ACT.mnet=v=>apply('net',v);
globalThis.WMarket={board,rules,breakout,isEligibleHero,breakoutScore,uniqueSymbols};
