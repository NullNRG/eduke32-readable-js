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
