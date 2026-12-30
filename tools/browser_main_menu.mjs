// menus.cpp Menu_Pre and M_RunMenu_Menu for MENU_MAIN. Entries, labels,
// font metrics and link IDs come from Menu_Init and the preprocessed table.
const menuKeyQueue=[];
export function handleLocalMenuKeys() {
  if (document.activeElement?.tagName!=='CANVAS') document.querySelector('canvas').focus({preventScroll:true});
}
function menuKey(event) {
  if (!['ArrowUp','ArrowDown','Enter','NumpadEnter','Escape'].includes(event.code)) return;
  event.preventDefault();
  if (!event.repeat) menuKeyQueue.push(event.code);
}
function labelBytes(ptr) {
  const data=menuBytes.sourceByteView(ptr);
  if (!data) throw new TypeError('Expected a menu label in original memory');
  const end=data.indexOf(0);
  return new TextDecoder().decode(data.subarray(0,end<0 ? data.length : end));
}
function drawRedText(text,font,x,y,shade,palette) {
  const glyphs=[];
  let width=0;
  for (const c of text.toUpperCase()) {
    if (c===' ') { width+=font.emptychar.x; continue; }
    const tile=menuText.G_GetStringTileASCII({opaque:null},font.tilenum,c.charCodeAt(0),font.textflags);
    const size=menuEngine.tilesiz[tile];
    if (!size?.x) throw Error('Missing red font tile '+tile);
    glyphs.push([tile,width,size.y]);
    width+=size.x*font.zoom+font.between.x;
  }
  for (const [tile,pos,height] of glyphs) {
    menuScreen.rotatesprite_fs(x-(width>>1)+pos,y-((height*font.zoom)>>1),font.zoom,0,tile,shade,palette,2|8|16);
  }
}
export function M_DisplayMenus() {
  menuNet.Net_GetPackets();
  const ps=menuGame.originalPlayerAt(menuCell_myconnectindex().value);
  if (!(ps.gm&1)) {
    menuEngine.walock[30720-3]=1;
    return;
  }
  if (currentScreen.menuID!==0) throw Error('Menu rendering required for '+currentScreen.menuID);
  window.addEventListener('keydown',menuKey);
  const menu=currentScreen.object;
  const entryAt=i=>cRecordObject(cPointerElementRef(menu.entrylist,i).value);
  while (menuKeyQueue.length) {
    const code=menuKeyQueue.shift();
    if (code==='ArrowUp' || code==='ArrowDown') {
      const delta=code==='ArrowUp' ? -1 : 1;
      for (let count=0;count<menu.numEntries;count++) {
        menu.currentEntry=(menu.currentEntry+delta+menu.numEntries)%menu.numEntries;
        if (!(entryAt(menu.currentEntry).flags&4)) break;
      }
    } else if (code!=='Escape') {
      const entry=entryAt(menu.currentEntry);
      if (!(entry.flags&1)) changeOriginalMenu(cRecordObject(entry.entry).linkID,menuGame.originalPlayerAt);
    }
  }
  ps.gm &= 0xef;
  Menu_AdjustForCurrentEntryAssignmentBlind(menu);
  const ticks=menuTimer.timer120()|0;
  const sine=menuEngine.sintable;
  const draw=menuScreen.rotatesprite_fs;
  if (!(menuScreen.G_GetLogoFlags__header_8eb7b53543e9()&0x400000)) {
    draw(160<<16,28<<16,65536,0,menuTiles.INGAMEDUKETHREEDEE,0,0,10);
    if (menuDefs.g_scriptVersion>=14)
      draw(260<<16,36<<16,65536,0,menuTiles.PLUTOPAKSPRITE+2,sine[(ticks<<4)&2047]>>11,0,10);
  }
  const labels=[];
  for (let i=0;i<menu.numEntries;i++) {
    const entry=entryAt(i);
    if (entry.flags&4) continue;
    const font=cRecordObject(entry.font);
    const y=entry.ytop+(((entry.ybottom-entry.ytop)>>17)<<16)-menu.scrollPos;
    const selected=i===menu.currentEntry;
    const label=labelBytes(entry.name);
    labels.push(label);
    drawRedText(label,font,160<<16,y,selected ? sine[(ticks<<5)&2047]>>12 : font.shade_deselected,
      selected ? font.pal_selected : font.pal_deselected);
    if (selected) {
      const shade=4-(sine[(ticks<<4)&2047]>>11);
      draw((160<<16)+font.cursorCenterPosition,y,font.cursorScale,0,menuTiles.SPINNINGNUKEICON+((ticks>>3)%7),shade,0,10);
      draw((160<<16)-font.cursorCenterPosition,y,font.cursorScale,0,menuTiles.SPINNINGNUKEICON+6-((6+(ticks>>3))%7),shade,0,10);
    }
  }
  window.entryRun.menu={id:currentScreen.menuID,selected:menu.currentEntry,labels};
}
