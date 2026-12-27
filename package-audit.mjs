// Lane 48 local audit. This is not World Manager's design-check.mjs.
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
process.chdir(import.meta.dirname)
const read=f=>fs.readFileSync(f,'utf8'),data=f=>JSON.parse(read(f)),exists=f=>fs.existsSync(f)&&fs.statSync(f).isFile()
const dims=f=>{const buf=fs.readFileSync(f);assert.equal(buf.toString('hex',0,8),'89504e470d0a1a0a');return [buf.readUInt32BE(16),buf.readUInt32BE(20)]}
const ss='samples/'
function sample(){
 const fm=data(ss+'field-map.json'),ts=read(ss+'PerpsDesk.tsx'),html=read(ss+'perps.html')
 assert(ts.includes('PerpsDeskProps')&&/export default/.test(ts))
 assert(/geoBlockEnabled\s*=\s*false/.test(ts))
 assert(html.indexOf('<main')>=0&&html.indexOf('</main>')<html.indexOf('<script')&&html.indexOf('</main>')>html.indexOf('<main'))
 assert(!/<iframe\b/i.test(html))
 assert(fm.fields.length>0&&fm.fields.every(x=>x.field&&x.selector&&x.source&&x.formula&&x.example))
 for(const w of [390,1440])assert.equal(dims(ss+'perps-'+w+'.png')[0],w)
 const keys=new Set(fm.fields.map(f=>f.field))
 const tags=[...html.split('<script')[0].matchAll(/data-(?:field|series)="([^"]+)"/g)]
 for(const [,v] of tags)assert(keys.has(v),v)
 assert(tags.length>0)
 console.log('PASS | Lane 50 sample | typed component, initial HTML, both PNG widths, '+fm.fields.length+' field definitions, '+tags.length+' opening tags')
}
sample()
if(process.argv.includes('--part'))process.exit(0)
const files=fs.readdirSync('.',{recursive:true}).filter(exists)
assert(files.length<5000)
const ban=new RegExp('leader'+'board','i')
for(const n of files){
 assert(!ban.test(n),n)
 if(!/\.(svg|css|md|mjs|ts|tsx|html|py|txt|json)$/i.test(n))continue
 const s=read(n)
 if(!['CHANGES.md','DECISIONS.md','README.md','open.json'].includes(n))assert(!ban.test(s),n)
 assert(!/(^|[^\d.])(?:300|200|120)\s+LOL\b/i.test(s),n)
}
for(const p of ['README.md','DECISIONS.md','open.json','field-map.json','routes.json','states.json','formulas.json','strings.json','flags.json','components.json','tokens/tokens.json','tokens/tokens.css','assets/icons.svg','index.html'])assert(exists(p),p)
const map=data('field-map.json'),routes=data('routes.json'),specs=data('components.json'),flags=data('flags.json')
assert.equal(flags.geoBlock,false)
assert.equal(routes.find(x=>x.path==='/perps').id,'market-grid')
assert.equal(routes.find(x=>x.path==='/perps/BTC').id,'perps')
assert.equal(routes.filter(x=>x.hidden).length,2)
assert(!read('index.html').includes('not-offered'))
assert.equal(specs.length,12)
for(const spec of specs){
 assert(read(spec.source).includes('export function '+spec.name))
 assert(Object.keys(spec.props).length)
 for(const img of spec.pictures)assert.equal(dims(img)[0],Number(/-(390|1440)-/.exec(img)[1]))
}
for(const r of routes){
 for(const f of [r.phone,r.desktop]){
 const s=read(f);assert(s.indexOf('<main')>=0&&s.indexOf('</main>')>s.indexOf('<main')&&s.indexOf('</main>')<s.indexOf('<script'),f)
 }
 for(const img of r.pictures)assert.equal(dims(img)[0],Number(/-(390|1440)-/.exec(img)[1]))
}
let count=0
const names=new Set(data('formulas.json').map(x=>x.id))
for(const [p,labels] of Object.entries(map.coverage)){
 const fields=Array.from(read(p).matchAll(/\sdata-field="([^"]+)"/g),x=>x[1])
 assert.deepEqual(fields.sort(),Object.keys(labels).sort(),p)
 count+=fields.length
}
assert.equal(count,map.fields.length)
for(const entry of map.fields){
 assert(exists(entry.source),entry.source)
 assert.equal(map.coverage[entry.path][entry.field],entry.example)
 assert(entry.formulaIds.every(x=>names.has(x)),entry.field)
}
let links=0
for(const n of files.filter(n=>n.endsWith('.html'))){
 const t=read(n).split('<script')[0]
 for(const [,url]of t.matchAll(/\s(?:src|href|data-destination)="([^"]+)"/gi)){
 if(/^(#|data:|https:\/\/)/.test(url))continue
 const ref=path.normalize(path.join(path.dirname(n),url.split(/[?#]/)[0]))
 assert(!ref.startsWith('..')&&exists(ref),n+' → '+url.slice(0,120));links++
 }
}
const logs=data('formulas.json')
assert.equal(logs.filter(x=>x.examples.length>=12).length,logs.length)
for(const x of logs.find(x=>x.id==='ensemble-fees').examples){
 const v=x.inputs.basisUsd
 assert(Math.abs(x.result.worldFee-v*.0025)<1e-9)
 assert(Math.abs(x.result.ensembleFee-v*(x.inputs.side==='deposit'?.001:.003))<1e-9)
 assert(Math.abs(x.result.creditLOL-v*(x.inputs.side==='deposit'?.5:.25))<1e-9)
}
const q=data('data/demo.json')
for(const [key,x]of [['pack',q.pack],['mixed',q.mixedCart]]){
 const cents=s=>Math.round(100*Number(s||0))
 assert.equal(cents(x.pay),10000+cents(x.fee||x.shop)+cents(x.network)+cents(x.bridge)+cents(x.reserve),key)
 assert.equal(cents(x.availableAfter),cents(q.wallet.available)-cents(x.pay))
}
assert.equal(read('strings.json'),read('strings/strings.json'))
console.log('PASS | '+routes.length+' designs, '+specs.length+' typed shared components, '+count+' numeric labels, '+links+' local references')
console.log('PASS | '+logs.length+' formula groups, '+logs.reduce((n,f)=>n+f.examples.length,0)+' examples, both charge directions and cart totals')
console.log('PASS | two dormant access designs, geoBlock false, no retired copy in restricted files')
console.log('PASS | Lane 48 local audit | '+files.length+' files')

