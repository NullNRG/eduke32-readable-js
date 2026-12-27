import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const calls=[];
const id={value:7};
const user={screenfade:1,bgstretch:1};
let trigger=false;
const env={window:{},performance,
  logoCells:{guniqhudid:()=>id,ud:()=>({value:user})},
  logo_screen:{},logo_entry:{},
  logo_engine:{xdim:640,ydim:480,rotatesprite_:(...args)=>calls.push([id.value,...args])},
  logo_input:{I_CheckAllInput:()=>trigger},
  videoClearScreen:n=>calls.push(['clear',n]),
  G_FadePalette:async (...args)=>{await Promise.resolve();calls.push(['fade',...args]);},
  I_ClearAllInput:()=>calls.push(['reset']),
  videoFadePalette:(...args)=>calls.push(['finish',...args])
};
runInNewContext(readFileSync(new URL('./browser_logo_services.mjs',import.meta.url),'utf8'),env);
env.rotatesprite_fs_id(1,2,3,4,5,6,7,8,99);
assert.deepEqual(calls.pop(),[99,1,2,3,4,5,6,7,8,0,0,0,0,639,479]);
assert.equal(id.value,7);
await env.fadepaltile(0,0,0,252,0,-28,42);
assert.deepEqual(calls.shift(),['clear',0]);
for (let step=252;step>=0;step-=28) {
  assert.deepEqual(calls.shift(),[7,160<<16,100<<16,65536,0,42,0,0,1098,0,0,0,0,639,479]);
  assert.deepEqual(calls.shift(),['fade',0,0,0,step]);
}
trigger=true;
await env.fadepaltile(1,2,3,0,252,28,42);
assert.deepEqual(calls,[['clear',0],['reset'],['finish',1,2,3,252]]);
user.screenfade=0;
await env.fadepaltile(1,2,3,0,252,28,42);
assert.equal(calls.length,3);
console.log('Full-screen sprite bounds, HUD ID, fade sequence and interruption passed');
