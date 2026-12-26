// Builds the store: one script for the first load, one for each later page, three style sheets, the first page. node tools/build.mjs [--logos]
// It writes into pub/ when there is one, otherwise into ../store, which already holds the data and the pictures. Another place: PUB=/some/folder node tools/build.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib'; import { execFileSync } from 'node:child_process';
process.chdir(path.resolve(import.meta.dirname, '..')); const esbuild = createRequire(import.meta.url)('esbuild'), PUB = process.env.PUB || (fs.existsSync('pub') ? 'pub' : '../store');
await import('./index16.mjs');
const {ingest}=await import('./nav.mjs');ingest();
const {valid}=await import('../src/core/config.js');
const {config}=await import('./formula.mjs');const settings=config();globalThis.__wlSettings=settings;
if(!valid(settings))throw Error('Invalid merchandising settings');
const facts=JSON.parse(fs.readFileSync('gen/market-facts.json')),asOf='2026-12-25T14:56:54Z';
const keys=['solana','ethereum','base','arbitrum','bnb','hyperevm','robinhood','bridge','VOL','iVOL','BEAR','iBEAR','BULL','iBULL'];
if(keys.some(k=>!facts[k])||Object.keys(facts).length!==keys.length)throw Error('Missing or unexpected market fact');
for(const [key,f] of Object.entries(facts)){
 const v=f.value;
 if(!f.source||!(Date.parse(f.date)<=Date.parse(asOf)&&Date.parse(asOf)<Date.parse(f.expires_at))||
 !(key==='bridge'?Number.isInteger(v.baseCents)&&v.baseCents>=0&&Number.isFinite(v.bps)&&v.bps>=0:keys.indexOf(key)>7?Array.isArray(v.mark)&&v.mark.length===4&&Number.isFinite(v.size)&&v.size>0&&v.mark[0]>0&&v.mark.every(Number.isFinite):Number.isFinite(v)&&v>0&&v<5)) throw Error('Invalid fact '+key)
}
const useCore = { name: 'core-is-one-object', setup(b) { b.onResolve({ filter: /core\/api\.js$/ }, () => ({ path: 'api', namespace: 'w' })); b.onResolve({ filter: /^\.\/pay\.js$/ }, () => ({ path: 'pay', namespace: 'w' })); b.onResolve({ filter: /^\.\/paper\.js$/ }, () => ({ path: 'paper', namespace: 'w' })); b.onLoad({ filter: /.*/, namespace: 'w' }, (a) => ({ contents: `module.exports = globalThis.${{ pay: 'WP', paper: 'PP', api: 'W' }[a.path]};`, loader: 'js' })); } };
const opt = { bundle: true, minify: true, format: 'iife', target: ['es2022', 'safari16.4'], charset: 'utf8', legalComments: 'none', logLevel: 'warning' };
fs.mkdirSync(PUB + '/js', { recursive: true });
await esbuild.build({ ...opt, define:{module:'undefined'}, entryPoints: ['src/core/main.js'], outfile: PUB + '/js/core.js' });
const lazy = fs.readdirSync('src/lazy').filter((f) => f.endsWith('.js')); for (const f of fs.readdirSync(PUB + '/js')) if (f !== 'core.js' && !lazy.includes(f)) fs.rmSync(PUB + '/js/' + f);
const cfg='globalThis.__wlSettings='+JSON.stringify(settings)+';';
if(Buffer.byteLength(cfg)>=7000)throw Error('formula.js too large');
fs.writeFileSync(PUB+'/js/formula.js',cfg);
await Promise.all(lazy.map((f) => esbuild.build({ ...opt, entryPoints: ['src/lazy/' + f], outfile: PUB + '/js/' + f, plugins: [useCore] })));
const ORDER = ['tokens', 'base', 'pulse', 'paint', 'act', 'tile', 'row', 'wall', 'pack', 'whale', 'bill', 'shell', 'find', 'tray', 'home', 'sheet','pass11'], LAST = ['perps', 'perp', 'ptok'], rest = fs.readdirSync('css').map((f) => f.replace('.css', '')).filter((f) => !ORDER.includes(f) && !LAST.includes(f)).sort();
// in the source every width asks the container "wl", so that a phone can be shown in a wide window. In the store it asks the window: older browsers would pin the bars at the foot of the page to the wrong box
export const asked = (s) => s.replace(/@container wl \(/g, '@media (').replace('container: wl / inline-size; ', '');
// three sheets: what the first page needs, what every later page needs, and /perps/
fs.mkdirSync(PUB + '/css', { recursive: true }); const SHEETS = [['store.css', ORDER], ['css/later.css', rest], ['css/perps.css', LAST.filter((f) => fs.existsSync(`css/${f}.css`))]];
for (const [to, l] of SHEETS) { const min = await esbuild.transform(asked(l.map((f) => fs.readFileSync(`css/${f}.css`, 'utf8')).join('\n')), { loader: 'css', minify: true, target: ['safari16.4', 'chrome120'] }); fs.writeFileSync(PUB + '/' + to, min.code.replace(/#([0-9a-f]{3,8})\b/gi,(m,h)=>{
 if(h.length<5)h=[...h].map(x=>x+x).join('');
 const a=Buffer.from(h,'hex');return a.length===4?'rgba('+[...a.slice(0,3),+(a[3]/255).toFixed(5)].join()+')':'rgb('+[...a].join()+')'
 })); }
// brand marks, chain marks and fonts: from static/ when it is there
for (const [a, b] of [['static/brand', 'brand'], ['static/chains', 'chains'], ['static/fonts', 'fonts']]) if (fs.existsSync(a)) for (const f of fs.readdirSync(a)) if (/\.(svg|png|webp|woff2|txt)$/.test(f)) { fs.mkdirSync(`${PUB}/${b}`, { recursive: true }); fs.copyFileSync(path.join(a, f), `${PUB}/${b}/${f}`); }
if (process.argv.includes('--logos')) { fs.rmSync(PUB + '/logos', { recursive: true, force: true }); fs.mkdirSync(PUB + '/logos'); execFileSync('python3', ['tools/sheets.py'], { stdio: 'inherit' }); }
// Each product receives its own observed hourly history.
fs.mkdirSync(PUB+'/data',{recursive:true});
fs.writeFileSync(PUB+'/data/ptok.js','globalThis.WD.ptok='+fs.readFileSync('gen/ptok.json','utf8')+';');
// Pre-render the shell. Generate the opening from the local snapshot once, using the saved view.
const G = (globalThis.WD = {}); for (const [k, f] of [['coins', 'coins'], ['l0', 'lines-0'], ['facts', 'facts']]) G[k] = JSON.parse(fs.readFileSync(`gen/${f}.json`, 'utf8'));
const readChunk=name=>{
 const raw=fs.readFileSync(PUB+'/data/'+name+'.js','utf8');
 return JSON.parse(raw.slice(raw.indexOf(']=')+2).replace(/;\s*$/,''));
};
G.rooms=readChunk('rooms');
const api = await import('../src/core/api.js'), { sprite } = await import('../src/core/icons.js');
// Transpose the catalog for compression. Restore rows losslessly before boot.
const {rows,...schema}=G.coins;
// The valuation column is only used by detail, table, quick view and discovery.
const fdv=schema.col.indexOf('fdv');
if(fdv<0)throw Error('Missing diluted valuation field');
fs.writeFileSync(PUB+'/data/valuation.js','{const values='+JSON.stringify(rows.map(r=>r[fdv]))+';W.coins.forEach((c,i)=>{c.fdv=WD.coins.rows[i]['+fdv+']=values[i]})}');
// Avoid sending pool ages twice where the two observations are identical.
const age=schema.col.indexOf('age'),seen=schema.col.indexOf('seen');
const columns=schema.col.map((k,i)=>rows.map(row=>i===fdv?null:i===seen&&row[i]===row[age]?false:row[i]));
fs.writeFileSync(PUB+'/data/coins.js','(window.WD=window.WD||{}).coins='+JSON.stringify(schema)+';{const a='+JSON.stringify(columns)+';a['+seen+']=a['+seen+'].map((v,i)=>v===false?a['+age+'][i]:v);WD.coins.rows=a[0].map((_,i)=>a.map(c=>c[i]))}');
 // Keep every default opener plus the busiest initial histories in the first response.
// Repartition the original series, without resampling. Other coins use lines() on demand.
const first=new Set(Object.keys(G.l0).slice(0,8));
for(const key of new Set(['home',...api.CHAINS,...Object.keys(api.CATS),...Object.keys(api.SUBS)])){
 for(const c of api.breakout(key).list.slice(0,5)) first.add(c.id);
}
const series=Object.entries({...readChunk('lines-1'),...readChunk('lines-0'),...G.l0}).sort(([a],[b])=>a<b?-1:a>b?1:0);
for(const i of [0,1]){
 const subset=Object.fromEntries(series.filter(([id])=>first.has(id)===(i===0)));
 fs.writeFileSync(PUB+'/data/lines-'+i+'.js','(window.WD=window.WD||{})["l'+i+'"]='+JSON.stringify(subset)+';');
 G['l'+i]=subset;
}
fs.writeFileSync(PUB + '/index.html', `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>world.lol, Round 4 candidate</title><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#E5203F"><link rel="icon" href="brand/favicon-16.svg"><link rel="stylesheet" href="store.css"><script>if(location.hash.length>2)document.documentElement.dataset.away=1</script></head>
<body>${sprite()}${api.frame('')}
<script src="data/coins.js"></script><script src="data/lines-0.js"></script><script src="data/facts.js"></script><script src="data/rooms.js"></script><script src="js/formula.js"></script><script src="js/core.js"></script></body></html>`);
const z = (f) => zlib.gzipSync(fs.readFileSync(f), { level: 9 }).length, kb = (n) => (n / 1024).toFixed(1) + ' KB';
console.log('first load script', kb(z(PUB + '/js/core.js')), 'zipped |', lazy.map((f) => f.replace('.js', '') + ' ' + kb(z(PUB + '/js/' + f))).join(', '), '| style', kb(z(PUB + '/store.css')), 'later', kb(z(PUB + '/css/later.css')), 'perps', kb(z(PUB + '/css/perps.css')), '| first data', kb(z(PUB + '/data/coins.js') + z(PUB + '/data/lines-0.js') + z(PUB + '/data/facts.js')+z(PUB+'/data/rooms.js')), '| html', kb(z(PUB + '/index.html')), '| FIRST LOAD', kb(['js/formula.js','js/core.js', 'store.css', 'data/coins.js', 'data/lines-0.js', 'data/facts.js','data/rooms.js', 'index.html'].reduce((a, f) => a + z(PUB + '/' + f), 0)));
// Refresh the original wrapper shell in place. Scene review stays opt-in on every page.
if (PUB === '../store' && fs.existsSync('../pages')) {
 api.setRoot('../../store/');
 for (const name of fs.readdirSync('../pages')) for(const size of ['desktop','phone']) {
 const file='../pages/'+name+'/'+size+'.html';
 if(!fs.existsSync(file))continue;
 const html=fs.readFileSync(file,'utf8').replace(/(<body data-root="..\/..\/store\/">)[\s\S]*?(?=<script src="..\/..\/store\/data\/coins.js")/,(_,tag)=>tag+'\n'+sprite()+api.frame('')+'\n');
 fs.writeFileSync(file,html.replace('<script src="../../store/js/formula.js"></script>','').replace(/(?:<script src="..\/..\/store\/data\/rooms.js"><\/script>\s*)?<script src="..\/..\/store\/js\/core.js">/, '<script src="../../store/data/rooms.js"></script>\n<script src="../../store/js/formula.js"></script><script src="../../store/js/core.js">'));
 }
 for(const size of ['phone','desktop']){
 const file='../pages/home/'+size+'.html';
 const html=fs.readFileSync(file,'utf8').replace('<link rel="stylesheet" href="../../assets/review.css">','').replace(/<script src="..\/..\/assets\/states.js"><\/script>\s*<script src="..\/..\/assets\/review.js"><\/script>/,`<script>if(/[?&](state|review)(=|&|$)/.test(location.search)){
 const l=document.createElement("link");l.rel="stylesheet";l.href="../../assets/review.css";document.head.append(l);
 for(const x of ["states","review"]){const t=document.createElement("script");t.async=false;t.src="../../assets/"+x+".js";document.body.append(t)}
 }else document.documentElement.dataset.done=1</script>`);
 fs.writeFileSync(file,html);
 }
 const rev='../assets/review.js' , code=fs.readFileSync(rev,'utf8');
 if(!code.includes("q.has('review')"))fs.writeFileSync(rev,code.replace('  var wait =', "  if (root.dataset.page==='home'&&!q.has('review')&&!q.has('state')) { root.dataset.done='1'; return; }\n  var wait ="));
 const frame='../assets/frame.js';
 fs.writeFileSync(frame,fs.readFileSync(frame,'utf8').replace("function () { window.WL_BAR(q.get('state'));", "function () { if(q.has('review'))window.WL_BAR(q.get('state'));"));
 fs.writeFileSync(rev,fs.readFileSync(rev,'utf8').replace("if (!q.get('shot') && self === top)", "if (q.has('review') && !q.get('shot') && self === top)"));
 fs.copyFileSync('css/tokens.css','../tokens/tokens.css');
}
