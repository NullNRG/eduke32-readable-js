// SPDX-License-Identifier: GPL-2.0-or-later
// Browser adaptation of anim.cpp's LPF branch. The caller supplies the
// original mounted file and compiled sound table. Preserve the delta buffer
// across every frame, including those decoded while the display is late.
import {Anim} from './browser_anim.mjs';

export async function playIntro(bytes, canvas, pump, clearInput, cue, report) {
  const anim=new Anim(bytes);
  const context=canvas.getContext('2d');
  const scratch=document.createElement('canvas');
  scratch.width=320;
  scratch.height=200;
  const blitter=scratch.getContext('2d');
  const image=blitter.createImageData(320,200);
  const palette=new Uint32Array(256);
  for (let j=0;j<256;j++) {
    const rgb=anim.palette.subarray(j*3,j*3+3);
    palette[j]=0xff000000 | (rgb[2]<<16) | (rgb[1]<<8) | rgb[0];
  }
  const target=new Uint32Array(image.data.buffer);
  const next=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  const start=await next();
  const interval=1000*9/120;
  let interrupted=false;
  const skip=()=>{ interrupted=true; };
  window.addEventListener('keydown',skip);
  canvas.addEventListener('pointerdown',skip);
  context.save();
  try {
    context.imageSmoothingEnabled=false;
    for (let i=1;i<anim.count;i++) {
      while (performance.now()<start+(i-1)*interval) {
        if (interrupted) return 1;
        await next();
        pump();
      }
      if (interrupted) return 1;
      const frame=anim.drawFrame(i);
      for (let p=0;p<frame.length;p++) target[p]=palette[frame[p]];
      blitter.putImageData(image,0,0);
      context.drawImage(scratch,0,0,canvas.width,canvas.height);
      report.introFrame=i;
      if (i===1 || i===19) cue(i===1 ? 244 : 14);
      await next();
      pump();
    }
    return 0;
  } finally {
    context.restore();
    window.removeEventListener('keydown',skip);
    canvas.removeEventListener('pointerdown',skip);
    clearInput();
  }
}
