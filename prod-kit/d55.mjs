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
 const data=JSON.parse(readFileSync(process.argv[2]||new URL('./source/gen/intel16.json',import.meta.url)));
 if(Array.isArray(data)){const issues=lintRelease(data);console.log(JSON.stringify(issues));if(issues.length)process.exitCode=1}
 else{data.tokens.forEach(validate);console.log('D55: '+data.tokens.length+' packet entries checked')}
}
