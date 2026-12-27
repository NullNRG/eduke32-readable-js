// softsurface.cpp BLIT for the browser's unscaled 32-bit destination.
// Reuse the engine's scan table, indexed image and packed palette in place.
import {sourceByteView} from '../runtime/source_bytes.mjs';

export function blit32(dest,src,scan,palette,res,out,scale) {
  if (scale!==65536 || res.x!==out.x || res.y!==out.y ||
      !(palette instanceof Uint32Array) || palette.length!==256) return false;
  const w=res.x,n=w*res.y;
  const bytes=sourceByteView(dest), pixels=sourceByteView(src), lookup=sourceByteView(scan);
  if (!bytes || !pixels || !lookup || bytes.byteOffset%4 || lookup.byteOffset%2 ||
      bytes.byteLength<n*4 || pixels.length<n || lookup.length<2*w) return false;
  const dst=new Uint32Array(bytes.buffer,bytes.byteOffset,n);
  const xPos=new Uint16Array(lookup.buffer,lookup.byteOffset,w);
  for (let x=0;x<w;x++) if (xPos[x]>=w) return false;
  for (let row=0;row<n;row+=w) {
    for (let x=0;x<w;x++) dst[row+x]=palette[pixels[row+xPos[x]]];
  }
  return true;
}

// a-c.cpp vlineasm4. Keep the compiled zero-shift path and final vplce
// writeback. Borrow the same bounded memory once per column group.
export function drawFour(count,p,step,shift,positions,increments,pal,buf) {
  const rows=Number(count);
  if (!Number.isSafeInteger(rows) || rows<1 || step<4 || shift<1 || shift>31) return false;
  const dst=sourceByteView(p);
  if (!dst || dst.length<(rows-1)*step+4) return false;
  const colors=pal.map(sourceByteView), textures=buf.map(sourceByteView);
  for (let c=0;c<4;c++) {
    if (!colors[c] || colors[c].length<256 || !textures[c]) return false;
    if (textures[c].length < 2**(32-shift)) {
      let pos=positions[c];
      for (let y=0;y<rows;y++) {
        if ((pos>>>shift)>=textures[c].length) return false;
        pos=(pos+increments[c])>>>0;
      }
    }
  }
  for (let y=0,offset=0;y<rows;y++,offset+=step) {
    for (let c=0;c<4;c++) {
      dst[offset+c]=colors[c][textures[c][positions[c]>>>shift]];
      positions[c]+=increments[c];
    }
  }
  return true;
}
