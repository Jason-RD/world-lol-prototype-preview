'use client'
import * as React from 'react'
import type {Snapshot} from './model'
import {TokenPage} from './TokenPage'
import {WalletPage} from './WalletPage'
export const initialToken='ondo-finance'
export const initialWallet='ethereum_0xb829e684df8e31b402a4d4aedf3bbc18a52e7589'
export function Preview({data,page}:{data:Snapshot;page:'token'|'wallet'}){
 const [hash,update]=React.useState('')
 React.useEffect(()=>{
  const change=()=>{update(location.hash.slice(1));window.scrollTo(0,0)}
  change();window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)
 },[])
 const [id,suffix]=hash.split('?')
 const query=new URLSearchParams(suffix),contract=query.get('scope')||''
 return page==='token'?<TokenPage data={data} tokenId={id||initialToken} contract={contract} key={hash}/>:<WalletPage data={data} key={hash} walletKey={id||initialWallet} from={query.get('asset')||''} contract={contract}/>
}
