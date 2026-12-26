'use client'
import {useEffect,useRef} from 'react'
export type View='tiles'|'table'|'mini'
export type Entry={page:'home'|'cart'|'checkout'}|{page:'c'|'coin'|'perps/tokens';slug:string}
export type CartLine={id:string;usd:number}
export type StoreProps={entry:Entry;theme?:'light'|'dark';onCart?:(lines:CartLine[])=>void;onRoute?:(path:string)=>void}
// Give the old-style renderer its own document. In particular, its delegated keyboard
// handler, focus management and custom elements cannot collide with a React host.
export function Storefront({entry,theme,onCart,onRoute}:StoreProps){
 const ref=useRef<HTMLIFrameElement>(null);
 const path=entry.page==='home'?'':entry.page+('slug'in entry?'/'+encodeURIComponent(entry.slug):'');
 useEffect(()=>{
  const frame=ref.current!;
  let dispose:(()=>void)|undefined;
  function attach(){
   dispose?.();
   const win=frame.contentWindow as (Window & {W?:{S:{cart:CartLine[]};AFTER:Array<()=>void>;run:(k:string,v:string)=>Promise<void>}})|null;
   if(!win?.W)return;
   const core=win.W;let last='';
   const sync=()=>{const items=core.S.cart.map(({id,usd})=>({id,usd}));const key=JSON.stringify(items);
    if(last!==key){last=key;onCart?.(items)}};
   const route=()=>onRoute?.(win.location.hash.slice(2));
   core.AFTER.push(sync);win.addEventListener('hashchange',route);
   sync();route();if(theme)void core.run('theme',theme);
   dispose=()=>{const i=core.AFTER.indexOf(sync);if(i>=0)core.AFTER.splice(i,1);win.removeEventListener('hashchange',route)}
  }
  frame.addEventListener('load',attach);attach();
  return ()=>{frame.removeEventListener('load',attach);dispose?.()}
 },[theme,onCart,onRoute]);
 return <iframe title="world.lol demo storefront" ref={ref} src={'/store/index.html#/'+path} style={{display:'block',width:'100%',height:'100dvh',border:0}}/>
}
