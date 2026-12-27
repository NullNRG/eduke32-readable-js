"""Differential test for the classic four-column drawing loop."""
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess

ROOT=Path(__file__).resolve().parents[1]
src=(ROOT/'factory-output/source-tree/eduke32-master/source/build/src/a-c.cpp').read_bytes()
a=src.index(b'void vlineasm4(')
body=src[a:src.index(b'\n}',a)+2]
header="""
#include <cstdint>
#include <cassert>
#include <cstring>
#include <fstream>
#define A_C_RESTRICT
#define CLASSIC_SLICE_BY_4
#define Bmemcpy memcpy
using bssize_t=int64_t;
char palookupoffse[4][256],bufplce[4][256];
int32_t vince[4]={10000001,20000000,0,-1234567};
uint32_t vplce[4]={4294967295u,42,10000,0};
int glogy=24,bpl=13;
"""
main="""
int main(int argc,char**argv) {
 std::ofstream out(argv[1],std::ios::binary);
 for(int c=0;c<4;c++) for(int i=0;i<256;i++){
  palookupoffse[c][i]=i*9+c;
  bufplce[c][i]=i*7+c;
 }
 char bytes[13*480]={};
 for(int n:{1,3,4,5,479,480}){
  vlineasm4(n,bytes);
  out.write(bytes,sizeof(bytes));
  out.write((char*)vplce,sizeof(vplce));
 }
}
"""
js="""
import {drawFour} from './tools/browser_blit.mjs';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const native=fs.readFileSync(process.argv[2]);
const table=k=>[0,1,2,3].map(c=>Uint8Array.from({length:256},(_,i)=>i*k+c));
const pos=new Uint32Array([4294967295,42,10000,0]);
const step=new Int32Array([10000001,20000000,0,-1234567]);
const dst=new Uint8Array(13*480);
let at=0;
for(const n of [1,3,4,5,479,480]){
 assert.equal(drawFour(BigInt(n),dst,13,24,pos,step,table(9),table(7)),true);
 for(const bytes of [Buffer.from(dst),Buffer.from(pos.buffer)]){
   assert(bytes.equals(native.subarray(at,at+bytes.length)));
   at+=bytes.length;
 }
}
assert.equal(at,native.length);
console.log('Native vlineasm4 pixel buffers and positions matched');
"""
with TemporaryDirectory() as tmp:
    tmp=Path(tmp)
    exe=tmp/'vline.exe'
    (tmp/'test.cpp').write_bytes(header.encode()+body+main.encode())
    subprocess.run(['clang++','-O2','-funsigned-char','-fwrapv',tmp/'test.cpp','-o',exe],check=True)
    subprocess.run([exe,tmp/'raw'],check=True)
    subprocess.run(['node','--input-type=module','-',tmp/'raw'],input=js,text=True,cwd=ROOT,check=True)
