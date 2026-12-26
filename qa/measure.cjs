// Node 20+ from extraction root. CHROME_BIN selects a local Chromium.
// With no directory, start the original benchmark. With a directory, audit the eight saved profiles.
const fs=require('node:fs'),assert=require('node:assert/strict'),cp=require('node:child_process'),path=require('node:path')
const dir=process.argv[2],rows=[]
for(const size of ['390x664','390x844','393x852','1440x900']) for(const theme of ['light','dark']){
 const profile=size+'-'+theme
 const log=dir?fs.readFileSync(path.join(dir,profile+'.log'),'utf8'):cp.execFileSync(process.execPath,['qa/periods.cjs',profile],{encoding:'utf8',stdio:['inherit','pipe','inherit']})
 const checks=log.split('\n').filter(v=>v.startsWith('{"place"')).map(v=>JSON.parse(v))
 const expected=[1,2,3,0,'interval:30','interval:300','style:swing','interval:14400','interval:86400','style:day']
 assert.deepEqual(checks.map(v=>v.t),expected,profile)
 checks.forEach((row,i)=>{
  assert.equal(row.width+'x'+row.height+'-'+row.theme,profile)
  assert.equal(row.place,i<4?'home':'desk')
  assert.equal(row.charts,i<4?5:1)
  assert(!row.fail&&Number.isFinite(row.ms)&&row.ms>=0)
  rows.push(row)
 })
}
const summary={}
for(const key of ['home','desk','all']){
 const times=rows.filter(row=>row.place===key||key==='all').map(row=>row.ms).sort((a,b)=>a-b)
 const n=times.length
 summary[key]={n,p50:+((times[n/2]+times[n/2-1])/2).toFixed(2),p95:times[Math.ceil(.95*n)-1],p100:times.at(-1),under:times.filter(ms=>ms<50).length}
}
console.log(JSON.stringify({summary,measurements:rows},null,2))
if(summary.all.under!==80)process.exitCode=1
