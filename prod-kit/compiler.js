import {violations} from './category-policy.js';
const signals=new Set('pace v7 d1 d7 d30 float buys sells dex dayAbs weekAbs turnover v30 top10 rev30 tvl volume change abs pool flow trades ticket depth venues holders age mcap gap backing trend fdv chains'.split(' '));
const windows=['5m','15m','1h','6h','24h','7d','30d'];
const assert=(ok,s)=>{if(!ok)throw TypeError('Category rules · '+s)};
export function compileFormula(formula){
 const rules=structuredClone(formula.categories??formula);
 const {minimum,cap,thresholds:t,filters,breadth,score,windows:map}=rules;
 assert(Number.isInteger(minimum)&&minimum>=3&&Number.isInteger(cap)&&cap>=minimum&&cap<=30,'card count');
 assert(breadth>0&&breadth<=1&&Number.isFinite(breadth),'breadth');
 assert(t&&[t.hourUsd,t.pace,t.minTrades].every(Number.isFinite)&&t.hourUsd>=10000&&t.pace>=1.5&&t.minTrades>=1,'spike floor');
 assert(Array.isArray(filters)&&filters.length>=20&&filters.length<=100,'filter count');
 const seen=new Set();
 for(const [id,title,key,mode] of filters){
  assert(/^[a-z][a-z0-9_-]{0,40}$/.test(id)&&!seen.has(id)&&signals.has(key)&&['high','low'].includes(mode),'filter '+id);
  assert(typeof title==='string'&&title.length<=70&&!/[<>]/.test(title)&&!violations(title).length,'row title');
  seen.add(id)
 }
 for(const w of windows){
  const [move,vol,pace,hours]=map[w]||[];
  assert([move,vol].every(k=>/^(m5|m15|h1|h6|d1|d7|d30|v1|v7|v30|usd_m5|usd_m15|usd_h1|usd_h6|dex|vol)$/.test(k))&&(!pace||/^(pace_(m5|m15|h1|h6)|x1|x7)$/.test(pace))&&Number.isFinite(hours)&&hours>0,'window '+w)
 }
 for(const weights of [score,rules.navWeights]){
  const values=Object.values(weights);assert(values.every(x=>Number.isFinite(x)&&x>=0)&&Math.abs(values.reduce((a,b)=>a+b,0)-1)<1e-9,'weights')
 }
 assert(rules.navOffsets.every(x=>Number.isInteger(x)&&x>=0)&&rules.navMetrics.every(([k,label])=>['activity','draw','bounce','range','change'].includes(k)&&!violations(label).length),'NAV');
 return Object.freeze(rules)
}
