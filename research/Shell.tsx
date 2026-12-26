'use client'
import * as React from 'react'
import {Asset,Snapshot,date,lookup,tokenURL} from './model'
type Child=React.ReactNode
export const F=({k,children}:{k:string;children:Child})=><span data-field={k}>{children}</span>
const glyphs={
 search:'M20 20l-5-5M10 17a7 7 0 1 1 0-14 7 7 0 0 1 0 14',
 arrow:'M5 12h14m-6-6 6 6-6 6',back:'M20 12H4l6-6m-6 6 6 6',
 copy:'M8 8h12v13H8zM15 4V3H3v13h1',x:'M5 5l14 14M5 19 19 5',
 ext:'M6 18 18 6M7 6h11v11',chev:'m6 9 6 6 6-6',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',
 clock:'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
 link:'M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 book:'M3 4h6l3 2 3-2h6v15h-6l-3 2-3-2H3zM12 6v14',
 info:'M12 11v5m0-9v.2M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
 wallet:'M20 8V5H4v15h16v-4M14 10h7v5h-7a2.5 2.5 0 0 1 0-5Z',
 check:'m4 12 5 5L20 6',network:'M9 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M19 18a4 4 0 1 1-8 0 4 4 0 0 1 8 0M9 8l6-2m-7 5 4 4m5-7-1 6'
}
export function I({name,size=17}:{name:keyof typeof glyphs;size?:number}){
 return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={glyphs[name]}/></svg>
}
export function Copy({value}:{value:string}){
 const [status,set]=React.useState('')
 return <button className="copy" title="Copy address" aria-label="Copy address" onClick={async()=>{try{await navigator.clipboard.writeText(value);set('Copied')}catch{set(value)}setTimeout(()=>set(''),4200)}}><I name={status==='Copied'?'check':'copy'} size={15}/>{status&&<span role="status" data-field="address">{status}</span>}</button>
}
export function Ref({url,children}:{url:string|null;children:Child}){return url&&/^https:\/\//.test(url)?<a className="ref" href={url} target="_blank" rel="noreferrer" data-field="source">{children} <I name="ext" size={13}/></a>:<span data-field="source">{children}</span>}
export function Mark({data,id,size=32}:{data:Snapshot;id:string;size?:number}){return <img alt="" width={size} height={size} className="mark" src={data.images[id]}/>}
export function Stamp({at}:{at:string}){return <span className="stamp" data-field="capture"><I name="clock" size={14}/>{date(at)} · Not live</span>}
export function Seg({choices,value,onChange,label,field='control'}:{choices:string[];value:number;onChange:(v:number)=>void;label:string;field?:string}){
 return <div className="seg" role="group" aria-label={label}>{choices.map((x,i)=><button type="button" key={x} data-field={field} aria-pressed={i===value} onClick={()=>onChange(i)}>{x}</button>)}</div>
}
export function Ident({address,size=34}:{address:string;size?:number}){
 let seed=0
 for(const c of address)seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0
 const color=['#5948b6','#195cb4','#913b57','#006e6c','#a24c1c','#382f42'][seed%6]
 return <svg width={size} height={size} aria-hidden="true" className="ident" viewBox="0 0 7 7" style={{color}}><rect fill="currentColor" opacity=".1" width="7" height="7"/>{Array.from({length:25},(_,i)=>(seed>>((i%5>2?4-i%5:i%5)+Math.floor(i/5)*3)&1)||i===12?<rect fill="currentColor" key={i} x={1+i%5} y={1+Math.floor(i/5)} width="1" height="1"/>:null)}</svg>
}
export function Shell({data,area,children}:{data:Snapshot;area:'Tokens'|'Wallets'|'Perps'|'Perp Tokens';children:Child}){
 const [dark,theme]=React.useState(false),dialog=React.useRef<HTMLDialogElement>(null)
 const [q,set]=React.useState(''), [opened,open]=React.useState(false)
 const matches=React.useMemo(()=>lookup(data,q),[data,q])
 React.useEffect(()=>{
  const key=(e:KeyboardEvent)=>{if(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey)){e.preventDefault();open(true);dialog.current?.showModal()}}
  window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key)
 },[])
 return <div className={'shop'+(dark?' dark':'')}>
 <header className="header"><div className="wrap nav">
 <a href="../store/home.html" className="brand"><img src={dark?data.darkmark:data.wordmark} alt="world.lol" width="139" height="30"/></a>
 <nav>{(['Tokens','Wallets','Perp Tokens','Perps'] as const).map((x,i)=><a key={x} aria-current={area===x?'page':undefined} href={['token.html','wallet.html','../store/home.html#/perps/tokens','../store/home.html#/perps'][i]}>{x}</a>)}</nav>
 <button className="search" onClick={()=>{open(true);dialog.current?.showModal()}}><I name="search"/><span>Find a token</span><kbd>⌘ K</kbd></button>
 <button className="plain" aria-label="Change theme" onClick={()=>theme(!dark)}><I name={dark?'sun':'moon'} size={19}/></button>
 <span className="demo">Demo</span></div></header>
 <dialog aria-label="Find a token" ref={dialog} onClose={()=>{open(false);set('')}}>
 <div className="searchbox"><I name="search"/><input autoFocus placeholder="Name or ticker" value={q} onChange={e=>set(e.target.value)} aria-label="Name or ticker" onKeyDown={e=>{if(e.key==='Enter'&&matches[0]){location.href=tokenURL(matches[0].id);dialog.current?.close()}}}/><button className="plain" aria-label="Close search" onClick={()=>dialog.current?.close()}><I name="x"/></button></div>
 <div className="results"><p className="muted small" data-field="results">{matches.length} {matches.length===1?'token':'tokens'} · Snapshot volume order within each match</p>{opened&&matches.map((a:Asset)=><a key={a.id} href={tokenURL(a.id)} onClick={()=>dialog.current?.close()}><Mark data={data} id={a.id}/><b data-field="asset">{a.name}</b><span data-field="symbol">{a.symbol}</span></a>)}{!matches.length&&<p>Try a different ticker or name.</p>}</div>
 </dialog>
 <main className="wrap">{children}</main>
 <footer className="wrap"><span>Demo · Saved observations only</span><a href="token.html#bitcoin">Native and wrapped balances</a></footer>
 </div>
}
