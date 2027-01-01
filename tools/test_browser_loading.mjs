import assert from 'node:assert/strict';
import {drawPrecacheProgress,loadStatusLine} from './browser_loading.mjs';
for (const [xdim,ydim,percent,width] of [[640,480,0,0],[640,480,50,287],[320,200,100,287],[853,480,23,176]]) {
  const calls=[];
  drawPrecacheProgress({xdim,ydim,rotatesprite_:(...args)=>calls.push(args)},percent);
  assert.deepEqual(calls.map(args=>[args[0]>>16,args[1]>>16,args[5]]),
    [[31,145,15],[159,145,15],[30,144,0],[158,144,0]]);
  for(const args of calls) {
    assert.equal(args[4],929);
    assert.deepEqual(args.slice(7),[26,0,0,0,0,width,ydim-1]);
  }
}

for (const ending of ['','\n','\r\n']) {
  const status='Loaded 56% (140/250 textures)';
  assert.equal(loadStatusLine(status+ending),status);
}
assert.equal(loadStatusLine('  Loading map . . . '),'  Loading map . . . ');
