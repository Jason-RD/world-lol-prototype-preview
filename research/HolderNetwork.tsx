'use client'
import * as React from 'react'
import {Asset,Dot,Graph,Measurement,components,covered,usable,chain,scopeName,flowState,matchFlow,fmt,pct,short,role,walletURL,date} from './model'
import {I,F,Copy,Ident,Seg,Ref} from './Shell'

export type HolderProps={asset:Asset;selected:number;select:(index:number)=>void}
export function HolderNetwork({asset:a,selected,select}:HolderProps){
 const m=a.measurements[selected],s=m?.scope
 const safe=!!s&&s.id===a.id&&covered(m)
 const wrap=s?.kind==='representation'
 const graph=safe?m.graph:null
 const g=graph&&graph.links.every(e=>e.asset===s?.contract&&graph.nodes.some(x=>x.address===e.sender)&&graph.nodes.some(x=>x.address===e.recipient))?graph:null
 return <section className="network" aria-label="Holder analysis">
 <div className="sectionline">
 <div className="row"><h2>Holder network</h2><span className="snap">Snapshot · Not live</span></div>
 {s&&<div className="scope">
 {a.measurements.length>1?<Seg value={selected} choices={a.measurements.map(o=>scopeName(o.scope))} onChange={select} label="Holder instrument" field="scope"/>:<b data-field="scope">{chain(s.chain)} · {s.kind==='native'?'Native':s.chain==='solana'?'Mint':'Contract'}</b>}
 {s.contract&&<span className="address"><F k="address">{short(s.contract)}</F><Copy value={s.contract}/></span>}</div>}
 </div>
 {wrap&&<p className="callout" data-field="scope"><b>{s.measured} on {chain(s.chain)} only.</b> Native {a.symbol} balances are excluded.</p>}
 {m&&safe&&g?<Network key={a.id+selected} m={m} g={g}/>:<div className="card empty">
 <I name="network" size={36}/><h3 data-field="scope">{safe&&usable(m)?fmt(m!.count!)+' addresses · ranked list pending':(s?.kind==='native'?'Native '+a.symbol+' holders':'Holder data')+' pending'}</h3>
 <p>{a.measurements.length>1?'Select a different instrument above to inspect its own holder list. Each chain and contract stays separate.':'There is no verified ranking for this instrument in the capture.'}</p></div>}
 <details className="evidence"><summary>How to read this map &amp; check the sources</summary>
 <p>Each bubble represents an address. Larger bubbles indicate larger sampled balances, with a minimum size for legibility. Numbers show supply rank. Arrows show sampled transfers. A path can run through a service or an exchange and does not prove shared ownership.</p>
 <p>Changes above one percent of the opening balance count as adding or trimming. Only complete windows qualify. Labeled services and contracts are excluded from that signal. A transfer alone cannot establish a trade.</p>
 <p>Paid Bubblemaps · Not live. The diagram uses saved chain data. A dash indicates an unavailable figure. Small counts below one hundred need a second reading.</p>
 {m?.sources.map((x,i)=><p key={i} data-field="evidence"><Ref url={x.url}>{x.name}</Ref> · {x.field} · {date(x.at)}</p>)}
 </details>
 </section>
}

function Network({m,g}:{m:Measurement;g:Graph}){
 const s=m.scope
 const [days,period]=React.useState(0), [hide,filter]=React.useState(false),[zo,z]=React.useState(1),[group,setGroup]=React.useState(0)
 const [selected,pick]=React.useState(''),[view,expand]=React.useState(false),[show,setShow]=React.useState(false)
 const sets=React.useMemo(()=>components(g,s),[g,s])
 const nodes=g.nodes.filter(n=>!hide||n.role==='unclassified')
 const ranks=nodes.filter(n=>!n.external).sort((u,v)=>u.rank-v.rank)
 const active=nodes.find(n=>n.address===selected)??ranks[0]??nodes[0]
 const links=g.links.filter(l=>nodes.some(n=>n.address===l.sender)&&nodes.some(n=>n.address===l.recipient))
 const selectedNetwork=sets[group-1]||[]
 const dim=(n:Dot)=>group>0&&!selectedNetwork.includes(n.address)
 const visibleRanks=group?ranks.filter(n=>!dim(n)):ranks
 const daysN=days?30:7
 const activity=(n:Dot)=>n.role==='unclassified'?flowState(matchFlow(m.activity,s,n.address,daysN)):'Excluded'
 const checked=visibleRanks.filter(n=>n.rank<=20&&!['Excluded','Not checked'].includes(activity(n)))
 const url=(n:Dot)=>walletURL(s.chain,n.address,s)
 const value=usable(m)
 const focus=(n:Dot)=>{pick(n.address);if(dim(n))setGroup(0)}
 const changeGroup=(i:number)=>{setGroup(i);filter(false);pick(sets[i-1]?.[0]||'');expand(false)}
 const k=1/zo
 const left=Math.max(0,Math.min(720*(1-k),(active?.x||360)-360*k))
 const top=Math.max(0,Math.min(470*(1-k),(active?.y||235)-235*k))
 const context=m.at?date(m.at):'Date unavailable'
 return <>
 <div className="twocol">
 <article className="card mapbox">
 <div className="metrics">
 <div><small>Holders</small><b data-field="count">{value?fmt(m.count!):'Withheld'}</b></div>
 <div><small data-field="ten">Top 10 share</small><b data-field="topShare">{value&&g.top10!=null?(g.approx?'≈ ':'')+pct(g.top10):'—'}</b></div>
 <div><small>Transfers</small><b data-field="transfers">{g.links.length||'—'}</b></div>
 <div><small>Networks</small><b data-field="networks">{sets.length||'—'}</b></div>
 </div>
 <div className="graph">
 <svg className="bubbles" viewBox={[left,top,720*k,470*k].join(' ')} aria-label="Balances and transfer paths" role="group">
 <defs><marker id="head" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L8 4 0 8z" fill="var(--wire)"/></marker></defs>
 {links.map((l,i)=>{
  const a=nodes.find(n=>n.address===l.sender)!,b=nodes.find(n=>n.address===l.recipient)!
  const length=Math.hypot(b.x-a.x,b.y-a.y)||1,dx=(b.x-a.x)/length,dy=(b.y-a.y)/length
  return <line data-field="wire" key={i} x1={a.x+dx*a.r} x2={b.x-dx*(b.r+2)} y1={a.y+dy*a.r} y2={b.y-dy*(b.r+2)} stroke="var(--wire)" strokeWidth="3.4" opacity={dim(a) ? .15:.96} markerEnd="url(#head)"/>
 })}
 {nodes.map(n=>{
  const klass=n.external?'peer':n.role==='unclassified'?'person':'service'
  return <g tabIndex={0} role="button" aria-label={'Inspect '+(n.label||short(n.address))} aria-pressed={n===active} key={n.address} className={klass+' node'} opacity={dim(n) ? .2:1} transform={'translate('+n.x+' '+n.y+')'} onClick={()=>focus(n)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();focus(n)}}}>
   <title>{(n.label||short(n.address))+' · '+(n.external?'Counterparty':pct(n.share))}</title>
   {n===active&&<circle r={n.r+5} fill="none" stroke="var(--ink)" strokeWidth="2.6"/>}
   <circle data-field="bubble" className="spot" r={n.r} stroke="var(--paper)" strokeWidth="2"/>
   <text data-field="rank" x="0" y="1" textAnchor="middle" dominantBaseline="central" fontWeight="800" fontSize={Math.min(n.r*.96,32)} fill="white">{n.external?null:n.rank}</text>{n.external&&<path d="M-7 7 7-7M-6-7H7V6" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round"/>}
   </g>
 })}
 </svg>
 {!nodes.length&&<p className="empty">No unclassified addresses in this sample.</p>}
 <div className="zoom"><button aria-label="Zoom in" onClick={()=>z(Math.min(2,zo+.5))}><I name="plus"/></button><button aria-label="Reset zoom" data-field="zoom" onClick={()=>z(1)}>{zo}×</button><button aria-label="Zoom out" onClick={()=>z(Math.max(1,zo-.5))}><I name="minus"/></button></div>
 </div>
 <div className="legend"><span>Unclassified</span><span>Service or contract</span>{g.nodes.some(n=>n.external)&&<span>Outside sample</span>}</div>
 {active&&<div className="selected" aria-live="polite"><Ident address={active.address} size={38}/><div className="grow"><b data-field="walletName">{active.label||short(active.address)}</b>
 <small data-field="position">{active.external?'Transfer counterparty':pct(active.share)+' of supply'} · {role(active.role)}</small></div><a className="inkbtn" href={url(active)}>Open wallet <I name="arrow" size={15}/></a></div>}
 <div className="mapfoot"><label><input type="checkbox" checked={!hide} onChange={()=>{filter(!hide);pick('');setGroup(0)}}/> Show services</label>
 {sets.length>0&&<select data-field="networkChoice" aria-label="Highlight transfer path" value={group} onChange={e=>changeGroup(Number(e.target.value))}><option value="0">All networks</option>{sets.map((set,i)=><option key={i} value={i+1}>Network {i+1} · {set.length} wallets</option>)}</select>}</div>
 {sets.length>0?<><button className="textbtn" aria-expanded={show} onClick={()=>setShow(!show)}><I name="link"/> {show?'Hide':'See'} transfer evidence <I name="chev"/></button>
 {show&&<div className="proofs">{links.filter(l=>!group||selectedNetwork.includes(l.sender)).map((l,i)=><div className="proof" key={i}><div data-field="peer"><a href={walletURL(s.chain,l.sender,s)}>{short(l.sender)}</a> → <a href={walletURL(s.chain,l.recipient,s)}>{short(l.recipient)}</a></div><Ref url={l.url}>{date(l.at)} · {fmt(Number(l.amount),4)} {s.measured}</Ref></div>)}{!links.length&&<p>Turn on services to see the connected parties.</p>}</div>}</>:<p className="small muted">Balances only. No sampled transfers for this scope.</p>}
 </article>
 <article className="card ranking">
 <div className="between"><h3>Top wallets</h3><Seg choices={['7D','30D']} label="Balance change" value={days} onChange={period} field="activityWindow"/></div>
 <div className="tablehead"><span>Address</span><span>Supply</span><span>Activity</span></div>
 <div className="rankrows">{(view?visibleRanks:visibleRanks.slice(0,8)).map(n=><div key={n.address} className={'rankrow'+(active===n?' chosen':'')}>
 <button className="rankbtn" onClick={()=>focus(n)} aria-label={'Locate '+short(n.address)}><F k="rank">{n.rank}</F><Ident address={n.address} size={30}/></button>
 <a className="walletLink" href={url(n)}>
 <span className="who"><b data-field="walletName">{n.label||short(n.address)}</b><small data-field="address">{n.label?short(n.address):role(n.role)}</small></span>
 <b data-field="position">{pct(n.share)}</b><small className={activity(n)==='Adding'?'up':activity(n)==='Trimming'?'down':''}>{activity(n)}</small><I name="arrow" size={14}/></a>
 </div>)}</div>
 {visibleRanks.length===0&&<p className="muted">No ranked address in this filter.</p>}
 {visibleRanks.length>8&&<button className="more" data-field="rankCount" onClick={()=>expand(!view)}>{view?'Show fewer':'Show all '+visibleRanks.length+' wallets'} <I name="chev"/></button>}
 <p className="small muted" data-field="activityCount">{checked.length?checked.length+' complete '+daysN+'D checks in the first 20 ranks.':'No complete '+daysN+'D checks in the first 20 ranks.'} Services excluded. {context}.</p>
 </article>
 </div>
 <div className="note"><I name="info"/><span data-field="analysis">{!value?'Holder count and concentration withheld pending confirmation. ':g.top10!=null?'The top ten include contracts and services. ':''}{g.links.length?'Transfers connect addresses, but cannot establish common control.':'Distances between bubbles are for legibility. No relationships are implied.'} {g.groups.length?'Shared funding evidence exists for '+g.groups.length+' group. ':''}{!g.top50?'The sample is too short for a top-50 share.':''}</span></div>
 </>
}
