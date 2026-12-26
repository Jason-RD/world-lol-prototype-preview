const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict')
const {url}=require('./shots.cjs')
;(async()=>{
 const report={failures:[],widths:{}}
 for(const width of [393,1440]){
  const r=report.widths[width]={renders:0,maps:0,marks:0,errors:[]}
  for(let offset=0;offset<200;offset+=40){
   const b=await chromium.launch({executablePath:process.env.CHROME_BIN,args:['--single-process','--no-zygote','--disable-gpu','--js-flags=--max-old-space-size=290']})
   try{
    const p=await b.newPage({offline:true,viewport:{width,height:width===393?852:900}})
    p.on('pageerror',e=>report.failures.push(e.message.slice(0,180)))
    await p.goto(url('token'));await p.waitForSelector('.bubbles')
    const q=await p.evaluate(async offset=>{
     const data=WORLD_SNAPSHOT,errors=[],sleep=()=>new Promise(ok=>setTimeout(ok,12))
     const marks=offset?[]:Object.values(data.images)
     for(const src of marks){const img=new Image;img.src=src;try{await img.decode()}catch{errors.push('image decode')}}
     let renders=0,maps=0
     for(const [id,a] of Object.entries(data.tokens).slice(offset,offset+40)){
      location.hash='#'+id
      for(let j=0;j<300&&document.querySelector('.asset h1')?.textContent!==a.name;j++)await sleep()
      if(document.querySelector('.asset h1')?.textContent!==a.name)errors.push('no view '+id);else renders++
      for(let i=0;i<a.measurements.length;i++){
       if(i){document.querySelectorAll('.scope button[data-field=scope]')[i]?.click();await sleep()}
       if(document.documentElement.scrollWidth>innerWidth+1)errors.push('overflow '+id)
       if(document.querySelector('.bubbles'))maps++
      }
     }
     return {renders,maps,marks:marks.length,errors}
    },offset)
    for(const k of ['renders','maps','marks'])r[k]+=q[k]
    r.errors.push(...q.errors)
    console.log(width,r.renders,r.maps,r.errors.length)
    fs.writeFileSync('sweep.json',JSON.stringify(report,null,2))
   }finally{await b.close()}
  }
  assert.equal(r.renders,200);assert.equal(r.maps,149);assert.equal(r.marks,205);assert.deepEqual(r.errors,[])
 }
 assert.deepEqual(report.failures,[])
})().catch(e=>{console.error(e);process.exitCode=1})
