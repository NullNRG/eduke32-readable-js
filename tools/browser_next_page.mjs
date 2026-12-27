// engine.cpp videoNextPage, classic renderer. The engine owns all records,
// counters and the permanent-sprite ring. A frame completes after cache aging.
export function nextPage(engine, surface, consoleDraw, timer, ageCache, globals) {
  const {head, tail, beforeRooms, frames} = globals;
  if (engine.qsetmode === 200) {
    const draw = p => engine.dorotatesprite(p.sx,p.sy,p.z,p.a,p.picnum,p.dashade,
      p.dapalnum,p.dastat,p.daalpha,p.dablend,p.cx1,p.cy1,p.cx2,p.cy2,p.uniqid);
    surface.videoBeginDrawing();
    for (let i=tail.value; i!==head.value; i=(i+1)&511) {
      const p=engine.permfifo[i];
      if (p.pagesleft>0 && p.pagesleft<=engine.numpages) draw(p);
    }
    surface.videoEndDrawing();
    if (engine.benchmarkScreenshot)
      throw Error('Benchmark capture requires the original videoCaptureScreen provider');
    consoleDraw();
    surface.videoShowFrame(0);
    surface.videoBeginDrawing();
    for (let i=tail.value; i!==head.value; i=(i+1)&511) {
      const p=engine.permfifo[i];
      if (p.pagesleft>=130) draw(p);
      if (p.pagesleft&127) --p.pagesleft;
      if (!(p.pagesleft&127) && i===tail.value) tail.value=(tail.value+1)&511;
    }
    surface.videoEndDrawing();
  }
  timer();
  ageCache();
  beforeRooms.value=1;
  frames.value=(frames.value+1)>>>0;
}
