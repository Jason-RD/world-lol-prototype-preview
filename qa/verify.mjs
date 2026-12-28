// Local design integrity check. Run with Node 20+ from the extracted root.
// This file does not implement or replace the separate World Manager checker.
import {readFileSync as get,existsSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {join} from 'node:path';
const read=f=>get(f,'utf8');
const list=dir=>readdirSync(dir,{withFileTypes:true}).filter(x=>x.name!=='.git').flatMap(x=>x.isDirectory()?list(join(dir,x.name)):[join(dir,x.name)]);
const files=list('.');
for(const name of ['PerpsDesk.tsx','perps.html','perps-390.png','perps-1440.png','field-map.json','index.html','pages/home/phone.html','pages/home/desktop.html','open.json','README.md','DECISIONS.md'])assert(existsSync(name),name);
const f=read('samples/perps.html'),m=JSON.parse(read('samples/field-map.json')),c=read('samples/PerpsDesk.tsx');
assert(f.indexOf('<main')>0&&f.indexOf('</main>')<f.indexOf('<script')&&f.includes('id="demo-snapshot"'));
assert(c.includes('interface PerpsDeskProps')&&c.includes('geoBlockEnabled = false')&&c.includes('Your stop is not active yet'));
assert.equal(new Set(m.fields.map(x=>x.field)).size,m.fields.length)
for(const r of m.fields)assert(r.field&&r.selector&&r.source&&r.formula&&r.worked_example,r.field);
for(const w of [390,1440]) {
 const bytes=get('samples/perps-'+w+'.png');assert.equal(bytes.readUInt32BE(16),w)
 for(const k of Object.keys(m.coverage[w]))assert(m.fields.some(row=>row.field===k),k)
}
const removed='leader'+'board';
for(const file of files){
 if(['DECISIONS.md','README.md','open.json'].includes(file))continue;
 if(!/\.(html|tsx|txt|css|svg|m?js|json|md|csv|cjs)$/.test(file))continue;
 const text=read(file);
 assert(!text.toLowerCase().includes(removed),file)
 assert(!/(?:300|200|120)\s+LOL\b/i.test(text),file);
 if(file.startsWith('store/'))assert(!/pending Jason|world\.lol (?:is independent|has no ties|is neutral|is unbiased|owns part of Ensemble)/i.test(text),file);
}
assert.equal(JSON.parse(read('flags.json')).geoBlock,false);
assert.equal((read('store/marks.js').match(/"logos\//g)||[]).length,732);
assert.equal((read('store/data/history23.js').match(/\["p-/g)||[]).length,149);
const hero=read('store/home.html');assert.equal((hero.match(/data-coin="pt-/g)||[]).length,6)
assert(read('store/js/desk.js').includes('Your stop is not active yet'));
if(existsSync('SHA256SUMS.txt')){
 const sums=read('SHA256SUMS.txt').trim().split('\n');assert.equal(sums.length,files.length-2)
 for(const row of sums){
  const [hash,file]=row.split('  ');assert.equal(createHash('sha256').update(get(file)).digest('hex'),hash,file)
 }
}
console.log('Local checks OK ·',files.length,'files ·',m.fields.length,'sample field definitions · 2 image widths · 732 icons');
