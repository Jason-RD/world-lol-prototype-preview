// Apply Claude's original checks in the opt-in review view, leaving the original test file untouched.
import fs from 'node:fs';import {spawnSync} from 'node:child_process';
const file='./.scene-test.mjs';
try {
 fs.writeFileSync(file,fs.readFileSync('folder.mjs','utf8').replace("file + '.html') + search","file + '.html') + (search?search+'&review=1':'?review=1')"));
 for(const mode of (process.argv[2]?[process.argv[2]]:['desktop','phone','frame'])){
 const o=spawnSync(process.execPath,[file,'../..',mode],{encoding:'utf8'});console.log(o.stdout,o.stderr);fs.writeFileSync('../../evidence/checks/folder-'+mode+'.log',o.stdout+o.stderr);
 }
} finally { fs.rmSync(file,{force:true}) }
