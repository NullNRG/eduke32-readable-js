"""Compare each local LPF frame and palette to the native animlib.cpp implementation."""
import json
import struct
import subprocess
import tempfile
from pathlib import Path
from test_browser_entry import ROOT

HEADER = """
#include <cstdint>
#include <cstring>
#include <cstdlib>
#define B_LITTLE16(v) (v)
#define B_LITTLE32(v) (v)
#define B_UNBUF16(ptr) ((ptr)[0] | ((ptr)[1]<<8))
#define Bmemcpy memcpy
#define Bmemset memset
#define Xrealloc realloc
#define DO_FREE_AND_NULL(p) do { free(p); (p)=nullptr; } while (0)
"""
MAIN = """
#include "compat.h"
#include "animlib.h"
#include <fstream>
#include <vector>
int main(int argc,char** argv) {
  std::ifstream f(argv[1],std::ios::binary|std::ios::ate);
  std::vector<uint8_t> bytes(f.tellg());
  f.seekg(0); f.read((char*)bytes.data(),bytes.size());
  if (ANIM_LoadAnim(bytes.data(),bytes.size())) return 1;
  std::ofstream g(argv[2],std::ios::binary);
  g.write((char*)ANIM_GetPalette(),768);
  for(int i=1;i<ANIM_NumFrames();i++) g.write((char*)ANIM_DrawFrame(i),64000);
  ANIM_FreeAnim();
}
"""
TEST = """
import fs from 'node:fs';
import {Anim} from './tools/browser_anim.mjs';
import assert from 'node:assert/strict';
const [src,ref]=process.argv.slice(2);
const bytes=fs.readFileSync(src);
const anim=new Anim(bytes), native=fs.readFileSync(ref);
assert.deepEqual(anim.palette, new Uint8Array(native.subarray(0,768)));
assert.equal(native.length,768+(anim.count-1)*64000);
for (let i=1;i<anim.count;i++) {
  const start=768+64000*(i-1);
  if (!native.subarray(start,start+64000).equals(anim.drawFrame(i))) throw Error('Frame '+i);
}
assert.throws(()=>new Anim(bytes.subarray(0,1300)).drawFrame(1),RangeError);
console.log(anim.count-1);
"""


def test_anim():
    from recover_browser_component import SOURCE
    src=SOURCE/'source/mact'
    data=(ROOT/'input-data/DUKE3D.GRP').read_bytes()
    count,=struct.unpack_from('<I',data,12)
    start=16+16*count
    results={}
    with tempfile.TemporaryDirectory() as folder:
        tmp=Path(folder)
        (tmp/'compat.h').write_text(HEADER)
        (tmp/'main.cpp').write_text(MAIN)
        exe=tmp/'check.exe'
        subprocess.run(['clang++','-O2','-I',tmp,'-I',src/'include',src/'src/animlib.cpp',
                        tmp/'main.cpp','-o',exe],check=True)
        for i in range(count):
            key,size=struct.unpack_from('<12sI',data,16+16*i)
            name=key.rstrip(bytes(1)).decode()
            if name.upper().endswith('.ANM'):
                (tmp/'anim').write_bytes(data[start:start+size])
                subprocess.run([exe,tmp/'anim',tmp/'native'],check=True)
                results[name]=int(subprocess.check_output(['node','--input-type=module','-',tmp/'anim',
                    tmp/'native'],input=TEST,text=True,cwd=ROOT))
                print(name,results[name],flush=True)
            start+=size
    assert results.get('LOGO.ANM')
    print(sum(results.values()),'frames matched')
    (ROOT/'reports/browser-anim-parity.json').write_text(json.dumps(
        dict(oracle='source/mact/src/animlib.cpp',frames=results,total=sum(results.values())),
        indent=2)+'\n',encoding='utf8')


if __name__=='__main__':
    test_anim()
