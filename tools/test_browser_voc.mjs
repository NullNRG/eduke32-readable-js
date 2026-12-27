import assert from 'node:assert/strict';
import fs from 'node:fs';
import {decodeVOC} from './browser_pcm.mjs';
const grp=fs.readFileSync(process.argv[2] || 'input-data/DUKE3D.GRP');
assert.equal(grp.subarray(0,12).toString(),'KenSilverman');
const count=grp.readUInt32LE(12);
let offset=16+16*count, decoded=0, frames=0;
const rejected=[];
for (let i=0;i<count;i++) {
  const index=16+i*16;
  const next=offset+grp.readUInt32LE(index+12);
  const name=grp.subarray(index,index+12).toString().split('\0')[0];
  if (/\.voc$/i.test(name)) {
    try {
      const {samples,rate}=decodeVOC(grp.subarray(offset,next));
      assert.ok(rate>0 && samples.length>0);
      decoded++;
      frames+=samples.length;
    } catch (error) {
      if (name!=='SNAKRM.VOC' || !error.message.includes('exceeds file bounds')) throw Error(name+' '+error);
      rejected.push(name);
    }
  }
  offset=next;
}
assert.ok(decoded>0);
console.log({decoded,frames,rejected});
