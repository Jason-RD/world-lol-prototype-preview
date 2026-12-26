import {violations} from './category-policy.js';
import {validate,lintD55} from './policy.js';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
export function lintRelease(rows){
 const issues=[];
 for(const [i,row] of rows.entries()){
  const {kind,text}=row;
  if(!['copy','bill','story','summary'].includes(kind)||typeof text!=='string')throw Error('Invalid editorial record '+i);
  for(const rule of lintD55(text,kind))issues.push({index:i,ref:row.ref,rule})
 }
 return issues
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
 if(['--copy','--story','--summary'].includes(process.argv[2])){
  const kind=process.argv[2].slice(2), problems=[];
  if(process.argv.length<4)throw Error('Provide a plain-text file');
  for(const file of process.argv.slice(3)){
   const rows=readFileSync(file,'utf8').split(/\r?\n/);
   rows.forEach((text,i)=>{
    const flags=[...new Set([...lintD55(text,kind),...violations(text,kind)])];
    if(/\b(?:expected|projected|positive|earn)\s+returns?\b/i.test(text))flags.push('Financial promotion');
    if(flags.length)problems.push({file,line:i+1,flags})
   })
  }
  console.log(JSON.stringify({problems}));if(problems.length)process.exitCode=1;
 }else{
 const data=JSON.parse(readFileSync(process.argv[2]||new URL('./source/gen/intel16.json',import.meta.url)));
 if(Array.isArray(data)){const issues=lintRelease(data);console.log(JSON.stringify(issues));if(issues.length)process.exitCode=1}
 else{data.tokens.forEach(validate);
 const feed=data.tokens.flatMap(t=>(t.xFeed||[]).map(p=>({kind:'copy',text:p.text,ref:p.url})));
 const issues=lintRelease(feed);
 if(issues.length)throw Error(JSON.stringify(issues));
 console.log(data.tokens.length+' featured records and '+feed.length+' linked excerpts screened');
 if(!process.argv[2]){
  const atlas=JSON.parse(readFileSync(new URL('./source/gen/atlas17.json',import.meta.url)));
  const add=Object.values(atlas.assets).filter(t=>t.story);
  for(const t of add){
   const st={...t.story};
   if(['usd1-wlfi','world-liberty-financial'].includes(t.id))for(const k of ['whatItDoes','whereItCameFrom'])st[k]=st[k].replace(/^USD1 is /,'The token is ');
   validate({symbol:t.symbol,story:st});
   for(const d of st.keyDates||[])if(lintD55(d.text||d,'story').length)throw Error(t.id+' date');
  }
  console.log(add.length+' further profiles screened');
 }}
}
}
