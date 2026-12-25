// Browser perturbation test, independent of opening assertions. No operating settings are modified.
const path=require('path'),fs=require('fs'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),{chromium}=require(require.resolve('playwright',{paths:[root+'/source']}));
const read=p=>JSON.parse(fs.readFileSync(root+'/'+p));
(async()=>{
const {compile}=await import('../source/tools/formula.mjs');
const raw=read('ai-formula/storefront-formula.json'),policy=read('ai-formula/pass12-policy.json');
const b=await chromium.launch(process.env.CHROME_BIN?{executablePath:process.env.CHROME_BIN}:{});
try{
const observe=async()=>{
 const p=await b.newPage({viewport:{width:1440,height:900}}),rules=compile(JSON.stringify(raw),policy);
 await p.route('**/formula.js*',r=>r.fulfill({contentType:'application/javascript',body:'globalThis.__wlSettings='+JSON.stringify(rules)}));
 await p.goto(require('url').pathToFileURL(root+'/pages/home/desktop.html').href);
 await p.waitForFunction(()=>window.SH);
 await p.evaluate(()=>W.need('js/market'));
 const view=await p.evaluate(()=>({
   version:W.FORMULA.version,home:W.breakout('home').list.slice(0,5).map(c=>c.sym),
   ai:W.breakout('ai').list.slice(0,5).map(c=>c.sym),
   packs:SH.homePacks().map(l=>l.name),
   rows: Object.fromEntries(Object.entries(WMarket.rules).map(([p,a])=>[p,a.length])),
   longest:Math.max(...Object.values(WMarket.rules).map(a=>a.length)),
   trading:W.allOf('hot').length,
   first:WMarket.rules.defi.slice(0,3),
   coins:W.coins.length
 }));
 await p.close();assert.equal(view.version,rules.version);return view;
};
const a=await observe();
raw.opening_score.pace.pace_cap=1.5;raw.opening_score.momentum.t_non_meme=12;
policy.rows.limit=12;policy.rows.filters.hot=1000000000;
policy.rows.priority.defi=[7,10,11,9];raw.packs.home_packs.reverse();
const v=await observe();console.log(JSON.stringify({default:a,probe:v},null,2));
assert.equal(a.coins,732);assert.notDeepEqual(a.packs,v.packs);assert(a.longest===22&&v.longest===12);
assert(v.trading<a.trading);assert.notDeepEqual(a.first,v.first);
assert(a.home.join()!=v.home.join()||a.ai.join()!=v.ai.join());
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
