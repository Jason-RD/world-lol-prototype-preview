// Repeat one quarter of the five-surface matrix in four smaller browser processes.
// Subgroups are disjoint by index. No result is dropped or retried within a subgroup.
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
const [w,theme,part]=process.argv.slice(2),dir=process.env.OUTDIR||'../../evidence/checks/defect',prefix=w+'-'+theme+'-';
if(!/^(1440|390)$/.test(w)||!/^(light|dark)$/.test(theme)||!/[0-3]/.test(part))throw Error('Usage: node replay-components.mjs 1440 dark 0');
const report={n:{},bad:[],errs:[],broken:[],st:{state:{},width:{},unread:{}},parts:[]};
for(let i=+part;i<16;i+=4){
 const have=process.argv.includes('--resume')&&fs.existsSync(dir+'/parts/'+prefix+i+'.json');
 const r=have?{status:0}:spawnSync(process.execPath,['defect.mjs',i+'/16',theme,w],{env:{...process.env,OUTDIR:dir+'/parts'},encoding:'utf8'});
 if(r.status!==0)throw Error(r.stderr.slice(0,300));
 const file='parts/'+prefix+i+'.json',a=JSON.parse(fs.readFileSync(dir+'/'+file));
 report.parts.push(file);
 for(const k of ['errs','bad','broken'])report[k].push(...a[k]);
 const sum=(b,q)=>{for(const [k,v]of Object.entries(q))b[k]=(b[k]||0)+v};
 sum(report.n,a.n);sum(report.st.width,a.st.width);sum(report.st.state,a.st.state);
 for(const [k,list]of Object.entries(a.st.unread||{}))(report.st.unread[k]??=[]).push(...list);
 for(const key of ['min','minK']) if(a.st[key]!=null)report.st[key]=Math.min(report.st[key]??Infinity,a.st[key]);
 console.log(file,a.n,a.bad.length,a.errs.length,a.broken.length);
}
if(Object.keys(report.n).length!==5||Object.values(report.n).some(x=>x!==183))throw Error('Incomplete matrix');
fs.writeFileSync(dir+'/'+prefix+part+'.json',JSON.stringify(report));
if(report.bad.length||report.errs.length||report.broken.length)process.exitCode=1;
