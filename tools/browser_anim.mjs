// SPDX-License-Identifier: GPL-2.0-or-later
// Adapted from EDuke32 source/mact/src/animlib.cpp, 3D Realms and contributors.
// The 64 KiB image persists between frames because skips preserve old pixels.
export class Anim {
  constructor(bytes) {
    this.bytes=bytes;
    this.view=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
    const read16=pos=>this.view.getUint16(pos,true);
    if (this.view.getUint32(0)!==0x4c504620 || this.view.getUint32(16)!==0x414e494d ||
        read16(20)!==320 || read16(22)!==200) throw Error('Expected 320x200 LPF animation');
    this.count=this.view.getUint32(8,true);
    this.image=new Uint8Array(65536);
    this.current=-1;
    this.palette=new Uint8Array(768);
    for (let i=0;i<256;i++) {
      const offset=256+i*4;
      this.palette.set([bytes[offset+2],bytes[offset+1],bytes[offset]],i*3);
    }
    const pages=read16(6);
    if (pages>256 || !pages || !this.count || this.count>65535)
      throw RangeError('Invalid LPF record count');
    this.pages=Array.from({length:pages},(_,i)=>{
      const at=1280+6*i;
      return {first:read16(at),records:read16(at+2),size:read16(at+4),table:0xb08+65536*i};
    });
  }
  drawFrame(frame) {
    if (!Number.isInteger(frame) || frame<0 || frame>=this.count) throw RangeError('Invalid frame');
    let n=this.current<0 || this.current>frame ? 0 : this.current;
    do this.renderFrame(n++); while (n<frame);
    this.current=frame;
    return this.image.subarray(0,64000);
  }
  renderFrame(n) {
    const page=this.pages.find(p=>n>=p.first && n<p.first+p.records);
    if (!page) throw RangeError('Missing LPF page');
    let offset=0;
    const slot=page.table+2*(n-page.first);
    for (let i=page.table;i<slot;i+=2) offset+=this.view.getUint16(i,true);
    if (offset>=page.size) return;
    let pos=page.table+2*page.records+offset;
    // Zero-length directory slots share the next physical record at
    // this offset. The native decoder also starts at the unchanged offset.
    let size=this.view.getUint16(slot,true);
    for (let i=slot+2; !size && i<page.table+2*page.records; i+=2)
      size=this.view.getUint16(i,true);
    if (size<4) throw RangeError('Missing LPF record');
    const end=pos+size;
    if (end>this.bytes.length || end>page.table-8+65536) throw RangeError('Truncated LPF record');
    if (this.bytes[pos+1]) {
      const extra=this.view.getUint16(pos+2,true);
      pos+=extra+(extra&1);
    }
    this.decodeFrame(pos+4,end);
  }
  decodeFrame(pos,end) {
    const {image,bytes}=this;
    let dst=0;
    function read() {
      if (pos>=end) throw RangeError('Invalid LPF command');
      return bytes[pos++];
    }
    while (true) {
      let length=read(), op='copy';
      if (!length) { op='fill'; length=read(); }
      else if (length>128) { op='skip'; length&=127; }
      else if (length===128) {
        length=read() | read()<<8;
        if (!length) return;
        if (!(length&32768)) op='skip';
        else { op=length&16384 ? 'fill' : 'copy'; length&=16383; }
      }
      if (dst+length>image.length) throw RangeError('LPF command exceeds image');
      if (op==='fill') image.fill(read(),dst,dst+length);
      if (op==='copy') {
        if (pos+length>end) throw RangeError('Short LPF copy');
        image.set(bytes.subarray(pos,pos+length),dst);
        pos+=length;
      }
      dst+=length;
    }
  }
}
