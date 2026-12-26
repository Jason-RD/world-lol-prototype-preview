import fs from 'node:fs';
process.chdir(import.meta.dirname);
fs.mkdirSync('public',{recursive:true});
fs.cpSync('store','public/store',{recursive:true});
