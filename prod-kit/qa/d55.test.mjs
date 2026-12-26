import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
test('D55 command fails closed on financial or internal copy, permits neutral text',()=>{
 const d=mkdtempSync(join(tmpdir(),'wl-copy-'));try{
 const path=join(d,'copy.txt');
 for(const [kind,line,code] of [['--copy','LOL is worth $3',1],['--copy','Fox vault',1],['--summary','Up ２％',1],['--copy','Pass 13',1],['--copy','Projected returns',1],['--summary','Volume rose on Solana.',0],['--copy','Each tap adds $25',0]]){
  writeFileSync(path,line);const r=spawnSync(process.execPath,['d55.mjs',kind,path]);assert.equal(r.status,code,r.stderr.toString());assert.equal(JSON.parse(r.stdout).problems.length,code)
 }
 }finally{rmSync(d,{recursive:true,force:true})}
})
