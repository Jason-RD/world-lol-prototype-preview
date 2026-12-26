'use client'
import * as React from 'react'
import {Snapshot,chain,flowState,matchFlow,tokenURL,walletURL,fmt,money,short,date,pct,role,scopeName} from './model'
import {Shell,Mark,Ident,Ref,I,Copy,Seg} from './Shell'
export type WalletPageProps={data:Snapshot;walletKey:string;from?:string;contract?:string}
const colors=['#d91c3e','#5949ac','#117869','#e89a40','#476691','#a65084','#63a49e','#b96735','#515658','#8765a4','#89a353','#d893b1']
export function WalletPage({data,walletKey,from,contract}:WalletPageProps){
 const w=Object.hasOwn(data.wallets,walletKey)?data.wallets[walletKey]:undefined
 const [span,period]=React.useState(0),[expanded,set]=React.useState(false)
 if(!w)return <Shell area="Wallets" data={data}><div className="card empty"><h2>Wallet snapshot unavailable</h2><a href="token.html">Back to tokens</a></div></Shell>
 const days=span?30:7
 const positions=(w.portfolio?.positions||[]).slice().sort((a,b)=>b.cents-a.cents)
 const total=positions.reduce((sum,v)=>sum+v.cents,0)
 const back=from&&Object.hasOwn(data.tokens,from)?from:w.observed[0]?.scope.id
 const origin=back?data.tokens[back]:undefined
 const sc=origin?.measurements.find(x=>x.scope.chain===w.chain&&(x.scope.contract||'native')===(contract||'native'))?.scope
 const backURL=origin?tokenURL(origin.id,sc?.contract||w.observed.find(h=>h.scope.id===origin.id)?.scope.contract):'token.html'
 const share=positions.map(x=>100*x.cents/total)
 const seen=w.observed
 return <Shell area="Wallets" data={data}>
 <div className="crumb"><a className="row" href={backURL} data-field="return"><I name="back"/> {origin?'Back to '+(sc?.measured||origin.symbol):'Token research'}</a><span className="stamp"><I name="clock" size={14}/>Snapshot · Not live</span></div>
 <section className="walletHero card">
 <div className="identity"><Ident address={w.address} size={62}/><div className="grow"><div className="row"><span className="kicker">{chain(w.chain)} · {role(w.role)}</span></div>
 <h1 data-field="walletName">{w.label||short(w.address)}</h1>
 <div className="row"><span className="mono" data-field="address">{w.address}</span><Copy value={w.address}/></div>
 {w.citation&&<Ref url={w.citation}>Label source</Ref>}</div></div>
 {w.portfolio&&total>0?<div className="portSummary"><div><small>Observed holdings</small><strong data-field="portfolio">{money(total/100)}</strong><small data-field="portfolioDate">{positions.length} assets · {date(w.portfolio.at)}</small></div>
 <svg className="donut" viewBox="0 0 100 100" role="img" aria-label="Sample portfolio weights" data-field="allocation">{share.map((v,i)=><circle key={i} fill="none" stroke={colors[i%colors.length]} cx="50" cy="50" r="40" pathLength="100" strokeWidth="15" strokeDasharray={v+' '+(100-v)} strokeDashoffset={-share.slice(0,i).reduce((n,x)=>n+x,0)} transform="rotate(-90 50 50)"/>)}</svg></div>:<div className="muted">Portfolio value unavailable</div>}
 </section>
 <div className="note"><I name="info"/>{w.role!=='unclassified'?'A service address may combine assets from many users. The label does not identify an individual.':'Only observed balances and sampled transfers are included. Ownership and trading skill are unknown.'}</div>
 <div className="twocol walletcols">
 <div className="stack">
 {w.portfolio&&total>0&&<article className="card reading positions"><div className="between"><h2>Top holdings</h2><Ref url={w.portfolio.url}>Source</Ref></div>
 <div className="posrow labels"><span>Token</span><span>Value</span><span>Weight</span></div>
 {positions.map((v,i)=>{
 const id=v.id||'apex-4',body=<><span className="row"><i style={{background:colors[i%colors.length]}}/><Mark data={data} id={id}/><span className="who"><b data-field="symbol">{v.symbol}</b><small data-field="quantity">{fmt(Number(v.balance),4)} units</small></span></span><b data-field="usdPosition">{money(v.cents/100)}</b><span data-field="allocation">{pct(share[i]!)}</span></>
 const target=data.tokens[id]
 return target?<a key={v.contract} className="posrow" href={tokenURL(id,target.measurements.find(m=>m.scope.chain===w.chain&&m.scope.contract===v.contract)?.scope.contract)}>{body}</a>:<div className="posrow" key={v.contract}>{body}</div>
 })}
 <p className="muted small" data-field="threshold">Reported positions of $1,000 or more. Weights refer to the displayed sample. Some holdings fall outside the token catalog.</p>
 </article>}
 <article className="card reading"><h2>Where this wallet appears</h2>{seen.map(h=><a key={scopeName(h.scope)} href={tokenURL(h.scope.id,h.scope.contract)} className="listing"><Mark data={data} id={h.scope.id}/><span className="grow"><b data-field="scope">{scopeName(h.scope)}</b><small data-field="rankDate">Rank {h.rank} · {date(h.at)}</small></span><b data-field="position">{pct(h.share)}</b><I name="arrow"/></a>)}{!seen.length&&<p className="muted">This address appears as a counterparty only.</p>}</article>
 </div>
 <div className="stack">
 <article className="card reading"><div className="between"><h2>Balance activity</h2><Seg choices={['7D','30D']} label="Wallet window" field="activityWindow" value={span} onChange={period}/></div>
 {seen.map(h=>{
 const f=matchFlow(w.flows,h.scope,w.address,days)
 const valid=f&&flowState(f)!=='Not checked'&&w.role==='unclassified'
 return <div className="proof" key={scopeName(h.scope)}><div className="between"><b data-field="symbol">{h.scope.measured}</b><span data-field="flow">{valid?flowState(f):w.role==='unclassified'?'Not checked':'Service excluded'}</span></div>{valid&&<Ref url={f.url}>{fmt(f.net,4)} units · {date(f.at)}</Ref>}</div>
 })}
 <p className="muted small" data-field="flowRule">{days} days · Only complete windows qualify. Missing data does not mean the balance stayed flat.</p></article>
 <article className="card reading"><h2>Linked wallets</h2><p className="small muted">Sampled transfers show counterparties. A link alone cannot establish common ownership.</p>
 {w.links.map((l,i)=>{
 const sent=l.sender===w.address,peer=sent?l.recipient:l.sender,other=data.wallets[w.chain+'_'+peer]
 return <div key={i} className="peerrow"><a className="listing" href={walletURL(w.chain,peer)}><Ident address={peer}/><span className="grow"><b data-field="walletName">{other?.label||short(peer)}</b><small data-field="peerAmount">{sent?'Sent':'Received'} · {fmt(Number(l.amount),4)} {l.measured}</small></span><I name="arrow"/></a><Ref url={l.url}>{date(l.at)} · Evidence</Ref></div>
 })}
 {!w.links.length&&<p>No transfer links in this snapshot.</p>}</article>
 {w.moves.length>0&&<article className="card reading"><h2 data-field="sampleDays">30-day transfer sample</h2>
 {(expanded?w.moves:w.moves.slice(0,4)).map((x,i)=><div className="proof between" key={i}><span data-field="move">{x.direction==='received'?'Received':'Sent'} {fmt(x.amount,4)} {x.symbol}</span><Ref url={x.url}>{date(x.at)}</Ref></div>)}
 {w.moves.length>4&&<button className="more" onClick={()=>set(!expanded)}>{expanded?'Show fewer':'All transfers'}</button>}</article>}
 </div></div>
 </Shell>
}
export default WalletPage
