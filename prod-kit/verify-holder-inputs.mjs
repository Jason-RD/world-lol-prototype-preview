import { readFileSync } from 'node:fs';
import { validateAtlas } from './validate-atlas.js';
import { isDeepStrictEqual } from 'node:util';
import { compile,read } from './holder-maps/src/build.mjs';
const snapshot = JSON.parse(readFileSync(new URL('./holder-maps/public/snapshot.json',import.meta.url)));
console.log(validateAtlas(snapshot));
const replay=JSON.parse(JSON.stringify(compile(read('evidence/observations.json'))));
if(!isDeepStrictEqual(replay,snapshot))throw new Error('The holder snapshot differs from the indexed evidence');
console.log('Replayed every balance and directed link');
