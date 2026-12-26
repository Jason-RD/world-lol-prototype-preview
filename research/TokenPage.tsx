'use client'
import * as React from 'react'
import {Asset,Snapshot,price,fmt,money,pct,date,tokenURL} from './model'
import {Shell,Mark,Stamp,Ref,I,Seg} from './Shell'
import {HolderNetwork} from './HolderNetwork'

export type TokenPageProps={data:Snapshot;tokenId:string;contract?:string}
export function Spark({values,negative=false}:{values:number[];negative?:boolean}){
 const [point,inspect]=React.useState<number|null>(null)
 if(values.length<2)return <p className="muted">No sampled price path for this interval.</p>
 const lo=Math.min(...values),hi=Math.max(...values),color=negative?'var(--red)':'var(--green)'
 const xy=values.map((v,i)=>[i/(values.length-1)*500,hi===lo?41:80-72*(v-lo)/(hi-lo)] as const)
 const path='M'+xy.map(p=>p.join(',')).join(' L')
 const index=point===null?-1:Math.round(point*(values.length-1)),p=xy[index]
 return <div className="spark" onPointerLeave={()=>inspect(null)} onPointerMove={e=>{const r=e.currentTarget.getBoundingClientRect();inspect(Math.max(0,Math.min(1,(e.clientX-r.x)/r.width)))}}>
 <svg aria-label="Historical price observations, oldest to newest" viewBox="0 0 500 92" preserveAspectRatio="none" data-field="prices">
 <defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1"><stop stopColor={color} stopOpacity=".2"/><stop offset="1" stopColor={color} stopOpacity=".01"/></linearGradient></defs>
 <path d={path+' L500 92H0Z'} fill="url(#wash)"/><path d={path} fill="none" stroke={color} strokeWidth="2.3" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
 {p&&<line x1={p[0]} x2={p[0]} y1="0" y2="92" stroke="currentColor" strokeDasharray="3 3"/>}
 </svg>{p&&<output data-field="samplePrice" style={{left:Math.min(83,Math.max(17,p[0]/5))+'%'}}>{price(values[index]!)}</output>}
 </div>
}
function Overview({a,data}:{a:Asset;data:Snapshot}){
 const [i,set]=React.useState(0)
 const change=a.change[i]??null,m=a.market
 return <section className="card overview">
 <div className="asset"><Mark id={a.id} data={data} size={56}/><div><div className="row"><h1 data-field="asset">{a.name}</h1><span className="tag" data-field="symbol">{a.symbol}</span></div>
 <div className="row"><strong data-field="price">{price(a.px)}</strong><b data-field="change" className={'change '+((change||0)<0?'down':'up')}>{change==null?'—':(change>0?'+':'')+pct(change)} · {['1D','7D','30D'][i]}</b></div></div></div>
 <div className="linebox"><div className="between"><small>Price history</small><Seg value={i} choices={['1D','7D','30D']} label="Price interval" onChange={set} field="span"/></div>
 <Spark values={a.series[i]||[]} negative={!!change&&change<0}/>{!!(a.odd&(1<<i))&&<small>Sources differ on direction.</small>}</div>
 <div className="tape"><div><small data-field="day">24h volume</small><b data-field="volume">{m.odd?'Flagged':money(m.vol)}</b></div>
 <div><small>DEX pace</small><b data-field="pace">{m.ratio==null?'—':fmt(m.ratio)+'×'}</b></div>
 <div><small>Market cap</small><b data-field="cap">{money(a.cap)}</b></div></div>
 </section>
}
function Stories({a}:{a:Asset}){
 const m=a.market,p=a.trend
 return <article className="card reading" id="story"><div className="between"><h2>Story &amp; drama</h2><I name="book" size={21}/></div>
 <h3 data-field="symbol">What {a.symbol} does</h3>
 <p data-field="background">{a.background}</p>{a.origin&&a.origin!==a.background&&<p data-field="background">{a.origin}</p>}
 <small><Ref url={a.ref}>{a.source.includes('intel16')?'world.lol · Research archive':a.source.includes('atlas17')?'Asset reference':a.source.includes('guides')?'world.lol · Token guide':a.source.includes('market evidence')?'world.lol · Market archive':a.source}</Ref></small>
 <h3>What changed</h3>
 <p data-field="marketBrief">{m.odd?'Volume was flagged in this snapshot.':a.symbol+' traded '+money(m.vol)+' across tracked markets in 24 hours.'} {m.ratio!=null?'Recorded DEX volume was '+fmt(m.ratio)+'× the previous week’s daily average.':''} {m.buys!=null&&m.sells!=null&&m.buys+m.sells>0?'The sampled pools recorded '+fmt(m.buys)+' buys and '+fmt(m.sells)+' sells.':''}</p>
 <small data-field="capture">Market snapshot · {date(m.at)}</small>
 {p&&<p data-field="tvl"><Ref url={'https://defillama.com/protocol/'+p.slug}>{p.name}</Ref> · TVL moved from {money(p.start)} to {money(p.end)} over 30 days. DefiLlama via HeyZibi · {date(p.date)} · Not live.</p>}
 <h3>Events &amp; disputes</h3>
 {a.events.length?a.events.map((e,i)=><div className="event" key={i}><small data-field="eventDate">{e.at} · {e.at>'2026-12-25'?'Scheduled at capture':e.kind}</small><p data-field="event">{e.body}</p><Ref url={e.url}>Read source</Ref></div>):<p>No sourced event in the archive. Price movement alone cannot establish a cause.</p>}
 </article>
}
function Social({a}:{a:Asset}){
 return <article className="card reading" id="social"><div className="between"><h2>On X</h2><span className="snap">Archive · Not live</span></div>
 {a.posts.length?<><p className="muted small">Topic summaries from saved posts. Follow a link for the original wording.</p>{a.posts.map(p=><div key={p.url} className="post"><div className="between"><b data-field="author">{p.name} <small>{p.handle}</small></b><Ref url={p.url}>View on X</Ref></div><p data-field="post">{p.reason}</p><small data-field="engagement">{date(p.at)} · {fmt(p.likes)} likes · {fmt(p.reposts)} reposts</small></div>)}</>:<p className="muted">No verified posts for this token in the archive. Sentiment is unknown.</p>}
 </article>
}
function Whale({a}:{a:Asset}){
 const w=a.whale
 return <article className="card reading"><div className="between"><h2>Whale positions</h2><span className="snap">HeyZibi · Not live</span></div>
 {w?<><p data-field="whaleMarket">{w[0]} · Hyperliquid perps · Dec 23, 2026</p><div className="between" data-field="whale"><b className="up">{money(w[1])} long</b><b className="down">{money(w[2])} short</b></div>
 <div className="bar"><i style={{width:(w[1]*100/Math.max(1,w[1]+w[2]))+'%'}}/></div><small>Sampled positions in dollars. These figures do not measure spot ownership.</small></>:<p className="muted">No matched perpetual market in this capture.</p>}</article>
}
export function TokenPage({data,tokenId,contract}:TokenPageProps){
 const a=Object.hasOwn(data.tokens,tokenId)?data.tokens[tokenId]:undefined
 const [scope,set]=React.useState(Math.max(0,a?.measurements.findIndex(m=>(m.scope.contract||'native')===contract)??0))
 const [tab,setTab]=React.useState(0)
 if(!a)return <Shell area="Tokens" data={data}><div className="card empty"><h2>Token snapshot unavailable</h2><a href="token.html">Browse tokens</a></div></Shell>
 const choose=(i:number)=>{set(i);history.replaceState(null,'',tokenURL(a.id,a.measurements[i]?.scope.contract))}
 return <Shell area="Tokens" data={data}>
 <div className="crumb"><div className="row"><a href="token.html">Token research</a> <span>/</span> <b data-field="symbol">{a.symbol}</b></div><Stamp at={a.market.at}/></div>
 <Overview key={a.id} a={a} data={data}/>
 <div className="tabs" role="group" aria-label="Research views">{['Holders','Story & drama','On X','Whales'].map((s,i)=><button key={s} aria-pressed={tab===i} onClick={()=>setTab(i)}>{s}{i===2&&a.posts.length>0&&<span data-field="posts">{a.posts.length}</span>}</button>)}</div>
 {tab===0&&<HolderNetwork asset={a} selected={scope} select={choose}/>}
 <div className={'readgrid tab'+tab}>{tab===3?<><Whale a={a}/><Stories a={a}/></>:tab===2?<><Social a={a}/><Stories a={a}/></>:<><Stories a={a}/><div className="stack"><Social a={a}/><Whale a={a}/></div></>}</div>
 <div className="row fine"><I name="info"/><span data-field="provenance">Prices and volume were captured separately on Dec 23, 2026. Open each section for observation dates. Paid Bubblemaps, X and HeyZibi are not live.</span></div>
 </Shell>
}
export default TokenPage
