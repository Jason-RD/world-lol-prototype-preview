// Chain + full identity are the join keys. Similar labels never establish a link.
import {lintD55} from './policy.js';
export const normal=a=>/^0x/i.test(a)?a.toLowerCase():a;
export const accountKey=(chain,address)=>chain+'/'+normal(address);
const ensure=(ok,why)=>{if(!ok)throw new TypeError(why)};
const valid=url=>/^https:\/\/[a-z0-9.-]+\//i.test(url||'');
export function projectEvidence({raw,extra,sources,sourcePacket,observed}){
 const assets=Object.create(null),accounts=Object.create(null);
 for(const t of [...raw,...extra.filter(x=>x.id==='native-hype')]){
  const {id,chain,address,symbol,wrapped,holders:h}=t;
  ensure(!assets[id]&&id&&chain,'Duplicate asset or missing chain');
  const base=sourcePacket.tokens.find(x=>x.catalogId===id);
  const b=observed.find(x=>x.id===id),snapshot=sources[id];
  const ext=h.countSource&&h.countSource!=='Store';
  if(ext)ensure(snapshot&&valid(snapshot.url)&&snapshot.url===h.countUrl&&snapshot.count===h.count&&snapshot.chain===chain&&normal(snapshot.address)===normal(address),'Holder source identity '+id);
  if(b)ensure(b.chain===chain&&normal(b.address)===normal(address)&&valid(b.url)&&b.url.endsWith('/'+b.address)&&b.rows.length===10&&!h.topHolders.length,'Additional snapshot mismatch '+id);
  const rows=b?b.rows.map(([rank,addr,balanceTokens,sharePctOfSupply])=>({rank,address:addr,balanceTokens,sharePctOfSupply,walletClass:/^0x0+(dead|0)$/i.test(addr)?'burn':'unclassified',approx:true})):h.topHolders;
  const links=h.links||[];
  const count=Number.isSafeInteger(h.count)&&h.count>0?h.count:null;
  const story=base?null:t.story;
  if(story)for(const line of [story.whatItDoes,story.whereItCameFrom])ensure(!lintD55(['usd1-wlfi','world-liberty-financial'].includes(id)?line.replace(/^USD1 is /,'The token is '):line,'story').length,'Review story for '+id);
  const source=b?.source||h.source, url=b?.url||h.sourceUrl||(['ethena','ondo-finance'].includes(id)?'https://ethplorer.io/address/'+address:'');
  if(rows.length)ensure(valid(url),'No source for '+id);
  const asset=assets[id]={id,symbol,chain,wrapped,count:ext?count:null,countUrl:h.countUrl,countSource:h.countSource,approx:h.approx,scope:h.countAsOf,url,source,story,
   stamp:b?'Retrieved Dec 25 · indexed '+b.cache:h.asOf,rows:[],links};
  const local=new Set();
  for(const item of rows){
   const key=accountKey(chain,item.address);
   ensure(!local.has(key)&&Number.isFinite(item.sharePctOfSupply)&&item.sharePctOfSupply>=0&&item.sharePctOfSupply<=100,'Invalid address share in '+id);
   local.add(key);
   const row={rank:item.rank,address:item.address,share:item.sharePctOfSupply,qty:item.balanceTokens,label:item.label||'',kind:item.walletClass,approx:item.approx};
   asset.rows.push(row);
   (accounts[key]??=[]).push([id,asset.rows.length-1])
  }
  if(b)ensure(asset.rows.reduce((n,r)=>n+r.share,0)<=100.1,'Invalid denominator');
  for(const x of links)ensure(x.kind==='transfer'&&/^https:\/\/etherscan\.io\/tx\/0x[a-f0-9]{64}$/i.test(x.url)&&[x.from,x.to].some(a=>local.has(accountKey(chain,a)))&&x.count>0,'Unsupported edge '+id);
 }
 return {assets,accounts}
}
