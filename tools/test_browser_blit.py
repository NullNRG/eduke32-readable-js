"""Compare the unscaled browser display path against softsurface.cpp."""
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
src = (ROOT/'factory-output/source-tree/eduke32-master/source/build/src/softsurface.cpp').read_bytes()
body = src[src.index(b'#define BLIT(x)'):src.index(b'void softsurface_blitBuffer(uint32_t')]
header = """
#include <algorithm>
#include <fstream>
#include <cstring>
#include <cstdint>
using std::min;
struct {int x,y;} bufferRes, destBufferRes;
uint32_t yScale16=65536, pPal[256];
uint16_t scanPosLookupTable[640];
uint8_t buffer[640*480];
uint32_t output[640*480];
int mulscale16(int x,int y){return (int64_t(x)*y)>>16;}
"""
main = """
int main(int argc,char**argv){
 std::ofstream out(argv[1],std::ios::binary);
 for(int w:{65,321,640}){
  bufferRes=destBufferRes={w,480};
  for(int i=0;i<256;i++) pPal[i]=i*0x1234567u;
  for(int i=0;i<w;i++) scanPosLookupTable[i]=w-1-i;
  for(int i=0;i<w*480;i++) buffer[i]=i*59;
  softsurface_blitBufferInternal(output);
  out.write((char*)output,w*480*4);
 }
}
"""
js = """
import {blit32} from './tools/browser_blit.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const native=fs.readFileSync(process.argv[2]);
let offset=0;
for(const x of [65,321,640]){
 const res={x,y:480},n=x*480;
 const dst=new Uint32Array(n+2).subarray(1,n+1);
 const src=Uint8Array.from({length:n},(_,i)=>i*59);
 const pal=Uint32Array.from({length:256},(_,i)=>i*0x1234567);
 const scan=Uint16Array.from({length:x},(_,i)=>x-1-i);
 assert.equal(blit32(dst,src,scan,pal,res,res,32768),false);
 assert.equal(blit32(dst,src,scan,pal,res,res,65536),true);
 assert(Buffer.from(dst.buffer,4,4*n).equals(native.subarray(offset,offset+4*n)));
 offset+=4*n;
}
assert.equal(offset,native.length);
console.log('Native blit matched',offset/4,'pixels');
"""
with TemporaryDirectory() as tmp:
    tmp=Path(tmp)
    exe=tmp/'blit.exe'
    (tmp/'test.cpp').write_bytes(header.encode()+body+main.encode())
    subprocess.run(['clang++','-O2',tmp/'test.cpp','-o',exe],check=True)
    subprocess.run([exe,tmp/'raw'],check=True)
    subprocess.run(['node','--input-type=module','-',tmp/'raw'],input=js,text=True,cwd=ROOT,check=True)
