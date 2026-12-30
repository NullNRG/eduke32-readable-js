import assert from 'node:assert/strict';
import {G_PlaybackDemo} from './browser_demo.mjs';

const events=[];
const record=name=>(...args)=>events.push([name,...args]);
const ps={gm:2,fta:0}, ud={multimode:1,recstat:2,reccnt:3};
const cells=Object.fromEntries(Object.entries({
  ud,ready2send:1,g_demo_playFirstFlag:0,g_demo_profile:0,g_demo_exitAfter:0,myconnectindex:0,
  pub:0,pus:0,g_netServer:0,g_whichDemo:2
}).map(([key,value])=>{const cell={value};return [key,()=>cell];}));
const screen=Object.fromEntries(['renderFlushPerms','fadepal','P_SetGamePalette','videoNextPage',
  'FX_StopAllSounds','S_ClearSoundLocks','I_ClearAllInput'].map(k=>[k,record(k)]));
screen.engineFPSLimit=()=>true;
screen.gameHandleEvents=async()=>{ps.gm=4;};
const demo={Demo_SetAllClocks:record('clock'),G_OpenDemoRead:n=>{events.push(['lookup',n]);return 0;}};
const api={cells,screen,player:()=>ps,demo,menu:{M_DisplayMenus:record('display'),handleLocalMenuKeys:record('keys')},
  controls:{Menu_Open:()=>{ps.gm|=1;}},background:{G_DrawBackground:record('draw')}};
assert.equal(await G_PlaybackDemo(api),0);
assert.deepEqual(events.splice(0),[['clock',0]]);
cells.ready2send().value=0;
assert.equal(await G_PlaybackDemo(api),0);
assert.deepEqual(events.filter(e=>e[0]==='lookup'),[['lookup',2],['lookup',1]]);
assert.deepEqual(events.map(e=>e[0]),['clock','renderFlushPerms','lookup','renderFlushPerms','lookup',
  'fadepal','P_SetGamePalette','draw','display','videoNextPage','fadepal','FX_StopAllSounds',
  'S_ClearSoundLocks','I_ClearAllInput','keys','draw','display','videoNextPage']);
assert.equal(ud.recstat,0);
assert.equal(ud.reccnt,0);
demo.G_OpenDemoRead=()=>1;
await assert.rejects(G_PlaybackDemo(api),/snapshot/);
console.log('Demo retry, menu order, game transition and unsupported snapshot checks passed');
