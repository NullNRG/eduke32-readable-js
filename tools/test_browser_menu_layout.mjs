import assert from 'node:assert/strict';
import {adjustSelection} from './browser_menu_layout.mjs';
const unit=65536;
const entry=()=>({type:1,font:{zoom:unit,emptychar:{y:12*unit},ypadding:2*unit},
  format:{marginBottom:10*unit},flags:0});
const menu={entrylist:[entry(),null,{flags:4},entry(),entry()],numEntries:5,currentEntry:4,
  format:{pos:{y:20*unit},bottomcutoff:-72*unit},scrollPos:0};
const adjust=()=>adjustSelection(menu,(a,i)=>a[i],x=>x,7,0);
assert.equal(adjust(),menu.entrylist[4]);
assert.equal(menu.entrylist[3].ytop,39*unit);
assert.equal(menu.entrylist[4].ybottom,72*unit);
assert.equal(menu.scrollPos,0);
menu.format.bottomcutoff=50*unit;
adjust();
assert.equal(menu.scrollPos,32*unit);
menu.currentEntry=0;
adjust();
assert.equal(menu.scrollPos,0);
console.log('Menu layout, hidden entries, spacing and scrolling passed');
