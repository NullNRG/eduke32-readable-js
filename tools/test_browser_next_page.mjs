import assert from 'node:assert/strict';
import {nextPage} from './browser_next_page.mjs';

const trace=[];
const engine={qsetmode:200,numpages:2,permfifo:new Array(512),
  dorotatesprite(...args){trace.push('sprite '+args[4]);}};
engine.permfifo[511]={picnum:45,pagesleft:1};
engine.permfifo[0]={picnum:52,pagesleft:130};
const globals={head:{value:1},tail:{value:511},beforeRooms:{value:0},frames:{value:9}};
const surface={videoBeginDrawing(){trace.push('begin');},videoEndDrawing(){trace.push('end');},
  videoShowFrame(w){assert.equal(w,0);trace.push('present');}};
const frame=()=>nextPage(engine,surface,()=>trace.push('console'),()=>trace.push('timer'),
  ()=>trace.push('cache'),globals);
frame();
assert.deepEqual(trace,['begin','sprite 45','end','console','present','begin','sprite 52','end','timer','cache']);
assert.equal(globals.tail.value,0);
assert.equal(engine.permfifo[0].pagesleft,129);
assert.equal(globals.beforeRooms.value,1);
assert.equal(globals.frames.value,10);
trace.length=0;
frame();
assert.equal(globals.tail.value,1);
assert.equal(engine.permfifo[0].pagesleft,128);
engine.qsetmode=0;
trace.length=0;
frame();
assert.deepEqual(trace,['timer','cache']);
assert.equal(globals.frames.value,12);
console.log('Classic page presentation, ring wrap, retained sprites and cache ordering passed');
