// Run from the candidate root with the Pass 24 directory as the first argument.
// Use the chart functions from the two builds on identical time series.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
function renderer(root) {
 const f=fs.readFileSync(path.join(root,'store/js/desk.js'),'utf8')
 const start=f.indexOf('function x0(r,t)'),end=f.indexOf('var K=g0,',start)
 assert(start>0&&end>start)
 return new Function(f.slice(start,end)+';return B')()
}
const before=renderer(process.argv[2]),after=renderer('.')
const summary={renders:0,wicks:0,bodies:0,volume:0}
const tools=['MA','EMA','Bands','RSI','MACD','Funding','Depth','Volume']
for(const wide of [true,false]) for(const dir of ['up','down','mixed','flat']) for(const indicators of [[],...tools.map(k=>[k]),tools]){
 const series=Array.from({length:138},(_,i)=>{
  const open=120+Math.sin(i/4)*18,close=open+({up:1,down:-1,mixed:Math.sin(i*.77),flat:0})[dir]
  return {at:1700000000000+i*60000,open,close,low:Math.min(open,close)-2,high:Math.max(open,close)+2,volume:i+4,rate:.00004*i,depth:i*i}
 })
 const args=[series,indicators,wide,3]
 const old=before(...args),fresh=after(...args),expected={},actual={}
 function put(obj,name,color,part) {const k=name+color;(obj[k]??=[]).push(part)}
 const ref=old.replace(/<g fill="var\(--(up|down)\)"><path d="([^"]+)" stroke="[^"]+"\/><rect x="([^"]+)" y="([^"]+)" width="([^"]+)" height="([^"]+)"\/><\/g>/g,(_,color,d,x,y,w,h)=>{
   put(expected,'wicks',color,d);put(expected,'bodies',color,'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z');return ''
 }).replace(/<rect x="([^"]+)" y="([^"]+)" height="([^"]+)" width="([^"]+)" fill="var\(--(up|down)\)" opacity=".55"\/>/g,(_,x,y,h,w,color)=>{
   put(expected,'volume',color,'M'+x+' '+y+'h'+w+'v'+h+'h-'+w+'Z');return ''
 })
 const check=fresh.replace(/<path data-bars="(wicks|bodies|volume)" (?:stroke|fill)="var\(--(up|down)\)"(?: fill="none"| opacity=".55")? d="([^"]+)"\/>/g,(_,name,color,d)=>{
   const parts=d.match(/M[^M]+/g);summary[name]+=parts.length
   for(const part of parts)put(actual,name,color,part)
   return ''
 })
 assert.equal(check,ref)
 assert.equal(Object.values(actual).flat().length,(wide?78:43)*(indicators.includes('Volume')?3:2))
 assert.deepEqual(actual,expected)
 summary.renders++
}
console.log(JSON.stringify(summary))
