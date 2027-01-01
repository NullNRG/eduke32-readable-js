// premap.cpp loading screen for a stock campaign map.
export async function G_DoLoadScreen(status,percent) {
  const ud=menuState.ud,who=menuState.screenpeek;
  if (ud.recstat===2 || !status)
    throw Error('Demo or blank load screen requested');
  const event=menuDeclarations.loadEvents;
  const sprite=menuGame.originalPlayerAt(who).i;
  const dispatch=menuScreen.VM_OnEventWithReturn__header_584de31ad809;
  const tile=dispatch(event.EVENT_GETLOADTILE,sprite,who,menuTiles.LOADSCREEN);
  menuScreen.P_SetGamePalette(menuGame.originalPlayerAt(menuCell_myconnectindex().value),0,1);
  if ((tile>>>0)<61440) {
    menuScreen.videoClearScreen(0);
    menuScreen.rotatesprite_fs(160<<16,100<<16,65536,0,tile,0,0,74+(ud.bgstretch?1024:0));
    const name=menuState.g_mapInfo[ud.volume_number*64+ud.level_number].name;
    drawRedText('Loading',menuOwner.MF_Redfont,160<<16,90<<16,0,0);
    if (name) drawRedText(labelBytes(name),menuOwner.MF_Redfont,160<<16,114<<16,0,0);
    drawRedText(loadStatusLine(labelBytes(status)),menuOwner.MF_Bluefont,160<<16,180<<16,0,0);
    if (percent!==-1) drawPrecacheProgress(menuEngine,percent);
    dispatch(event.EVENT_DISPLAYLOADINGSCREEN,sprite,who,percent);
  }
  await menuScreen.videoNextPage();
  if (percent>=0 && window.entryRun) {
    const first=!window.entryRun.precache;
    window.entryRun.precache={percent,status:loadStatusLine(labelBytes(status))};
    if (first && window.capturePrecache) {
      await window.capturePrecache(window.entryRun.precache,document.querySelector('canvas').toDataURL());
    }
  }
  if (percent===-1 && window.captureFadeFrame) await window.captureFadeFrame(tile,document.querySelector('canvas').toDataURL());
}

export function G_UpdateScreenArea() {
  const ud=menuState.ud;
  if (menuEngine.qsetmode!==200) return;
  ud.screen_size=Math.min(64,Math.max(0,ud.screen_size));
  if (!ud.screen_size) menuScreen.renderFlushPerms();
  const size=Math.max(0,ud.screen_size-8);
  const bottom=menuEngine.tilesiz[menuDefs.g_scriptVersion>=16 ?
    menuTiles.WIDESCREENSTATUSBAR : menuTiles.BOTTOMSTATUSBAR].y;
  const width=menuEngine.xdim,height=menuEngine.ydim;
  const x=Math.trunc(size*width/160);
  const y=Math.trunc(size*(20000-bottom*ud.statusbarscale)/(200-bottom));
  const y1=Math.trunc((y+loadMap.fragbarheight()*100)*height/20000);
  const y2=Math.trunc((20000-y-(ud.screen_size>=8&&!ud.statusbarmode ? bottom*ud.statusbarscale : 0))*height/20000);
  if (menuScreen.VM_HaveEvent(menuDeclarations.loadEvents.EVENT_UPDATESCREENAREA))
    throw Error('Custom screen-area events require VM_ExecuteEventWithValue');
  menuEngine.videoSetViewableArea(x,y1,width-x-1,y2-1);
  loadScreen.G_GetCrosshairColor();
  const color=loadScreen.CrosshairColors;
  loadScreen.G_SetCrosshairColor(color.r,color.g,color.b);
  menuGame.invalidateGamePages();
}

// premap.cpp and mhk.cpp. A missing optional .mhk still clears sprite extensions.
export function G_LoadMapHack(out,filename) {
  if (filename) out.set(new TextEncoder().encode(labelBytes(filename)+'\0'));
  mapFiles.append_ext_UNSAFE(out,new TextEncoder().encode('.mhk\0'));
  menuBytes.sourceByteView(menuEngine.spriteext).fill(0);
  menuBytes.sourceByteView(menuEngine.spritesmooth).fill(0);
  const script=mapScripts.scriptfile_fromfile(out);
  if (script) {
    mapScripts.scriptfile_close(script);
    throw Error('Map hack commands need engineLoadMHK');
  }
  if (mapHacks.usermaphacks) throw Error('Custom map hack lookup requires find_usermaphack');
}

// The native loader writes one vec3_t and two int16_t outputs. The level
// code passes C++ field references, including the local playerAngle.
export function loadPlayerBoard(filename,flags,position,angle,sector) {
  const xyz=menuBytes.sourceByteView(position.value);
  if (xyz?.byteLength!==12) throw TypeError('Expected packed vec3_t output');
  const a=new Int16Array([angle.value]),s=new Int16Array([sector.value]);
  const removed=menuEngine.engineLoadBoard(filename,flags,xyz,a,s);
  angle.value=a[0];
  sector.value=s[0];
  if (removed>=0) {
    const v=new DataView(xyz.buffer,xyz.byteOffset,12);
    window.entryRun.board={file:labelBytes(filename),position:[0,4,8].map(i=>v.getInt32(i,true)),
      angle:angle.value,sector:sector.value,removed,sectors:menuEngine.numsectors,
      walls:menuEngine.numwalls,sprites:menuEngine.Numsprites};
    console.info('engineLoadBoard returned',JSON.stringify(window.entryRun.board));
  }
  return removed;
}


// G_DoLoadScreen uses two layers of tile 929 clipped to the cache percentage.
export function drawPrecacheProgress(engine,percent) {
  const width=Math.trunc(Math.trunc((engine.xdim-1)*288/320)*percent/100);
  for (const [x,y,shade] of [[31,145,15],[159,145,15],[30,144,0],[158,144,0]])
    engine.rotatesprite_(x<<16,y<<16,65536,0,929,shade,0,26,0,0,0,0,width,engine.ydim-1);
}

// premap.cpp formats the progress counter with a final newline. Its empty
// second line has no glyphs. Preserve all printable spacing in the first.
export function loadStatusLine(text) {
  return text.replace(/(?:\r\n|\n)$/, '');
}
