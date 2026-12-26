// Local design QA. Requires Node 24, React 19, react-dom and esbuild.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {buildSync}=require('esbuild'),{renderToString}=require('react-dom/server'),{createElement:e}=require('react')
process.chdir(__dirname)
const input={window:{}}
vm.runInNewContext(fs.readFileSync('snapshot.js','utf8'),input)
const data=input.window.WORLD_SNAPSHOT,api={}
const build=buildSync({stdin:{contents:"export * from './model'; export * from './TokenPage';export * from './WalletPage';export * from './Preview'",resolveDir:__dirname,loader:'tsx'},bundle:true,jsx:'automatic',target:'es2022',platform:'node',packages:'external',write:false})
const pkg={exports:api}
new Function('module','exports','require',build.outputFiles[0].text)(pkg,api,require)
const {Preview,TokenPage,WalletPage,components,lookup,usable,flowState}=pkg.exports
let tokenPages=0,walletPages=0,maps=0,wraps=0,transfers=0,networkCount=0,positions=0,stories=0,x=0,events=0,whales=0,withheld=0
const found=new Set()
for(const page of ['token','wallet']){
 const saved=fs.readFileSync(page+'.html','utf8')
 assert(saved.includes(renderToString(e(Preview,{data,page}))))
 assert(saved.indexOf('</main>')<saved.indexOf('<script'))
}
for(const t of Object.values(data.tokens)){
 const props={data,tokenId:t.id}
 const html=renderToString(e(TokenPage,props))
 assert(html.includes('Not live')&&html.includes('Story &amp; drama')&&html.includes('On X'))
 assert(!/NaN|undefined|Infinity/.test(html.replace(/data:image[^"]+/g,'')),t.id)
 tokenPages++
 assert(t.background?.length>10)
 stories++
 for(const p of t.posts){assert.match(p.url,/^https:\/\/x\.com\/\w+\/status\/\d+$/);x++}
 for(const v of t.events){assert(v.url.startsWith('https://'));events++}
 if(t.whale)whales++
 for(const m of t.measurements){
  const s=m.scope
  assert.equal(s.id,t.id)
  const view=m===t.measurements[0]?html:renderToString(e(TokenPage,{...props,contract:s.contract}))
  if(s.kind==='representation'){
   assert(s.contract&&view.includes('balances are excluded'))
   assert.equal(m.data_status,'wrapped_proxy_labeled');wraps++
  }
  if(s.kind==='native'){
   assert.equal(s.contract,null)
   if(m.data_status==='pending_index')assert(!view.includes('class="bubbles"')&&!view.includes('data-field="count"'))
  }
  if(m.data_status==='pending_index')assert(!m.graph&&m.count===null)
  if(!m.graph)continue
  assert(view.includes('class="bubbles"'),t.id);maps++
  if(!usable(m)){assert(view.includes('Withheld'));withheld++}
  for(const node of m.graph.nodes){
   const key=s.chain+'_'+node.address,w=data.wallets[key]
   assert(w&&w.chain===s.chain&&w.address===node.address);found.add(key)
   if(!node.external)positions++
  }
  for(const link of m.graph.links){assert.equal(link.asset,s.contract);assert(link.url.startsWith('https://'));transfers++}
  networkCount+=components(m.graph,s).length
 }
}
for(const [key,w] of Object.entries(data.wallets)){
 const html=renderToString(e(WalletPage,{data,walletKey:key}))
 assert(html.includes(w.address)&&html.includes('Not live'))
 assert(!html.includes('NaN'))
 for(const link of w.links)assert(data.wallets[w.chain+'_'+link.sender]&&data.wallets[w.chain+'_'+link.recipient])
 for(const v of w.portfolio?.positions||[])assert(data.images[v.id||'apex-4'])
 walletPages++
}
assert.equal(lookup(data,'eth')[0].id,'ethereum');assert.equal(lookup(data,'xrp')[0].id,'ripple')
assert.equal(flowState({complete:true,net:1,balance:101}),'Holding')
assert.equal(flowState({complete:false,net:15,balance:100}),'Not checked')
assert.equal(flowState({complete:true,net:3,balance:103}),'Adding')
assert.equal(flowState({complete:true,net:-2,balance:98}),'Trimming')
assert.equal(found.size,walletPages)
assert.equal(tokenPages,200)
assert.equal(walletPages,1888)
assert.equal(maps,149)
assert.equal(Object.keys(data.images).length,new Set(Object.values(data.images)).size)
const report={tokenPages,walletPages,maps,wraps,transfers,networkCount,positions,stories,x,events,whales,withheld,marks:Object.keys(data.images).length}
console.log(JSON.stringify(report))
