"""Compare the exact SSE load and conversion used by Blrintf with JavaScript."""
import os
from pathlib import Path
import subprocess
import tempfile

ROOT=Path(__file__).resolve().parents[1]
with tempfile.TemporaryDirectory() as temp:
    cpp=Path(temp)/'round.cpp'
    exe=cpp.with_suffix('.exe' if os.name=='nt' else '')
    cpp.write_text(r'''
#include <xmmintrin.h>
#include <cstdio>
int main() {
    for (int i=-131071;i<=131071;i++) {
        float x=i+0.5f;
        int y=_mm_cvtss_si32(_mm_load_ss(&x));
        std::fwrite(&y,sizeof(y),1,stdout);
    }
}
'''.replace('#include <cstdio>', '''#include <cstdio>
#ifdef _WIN32
#include <fcntl.h>
#include <io.h>
struct Binary { Binary(){_setmode(_fileno(stdout),_O_BINARY);} } binary;
#endif'''))
    subprocess.run(['clang++','-O2',str(cpp),'-o',str(exe)],check=True)
    native=subprocess.check_output([str(exe)])
    js=subprocess.check_output(['node','--input-type=module','-e',r'''
import { _mm_cvtss_si32, _mm_load_ss, clamp } from './tools/browser_control_scalar.mjs';
import assert from 'node:assert/strict';
for (const x of [NaN,Infinity,-Infinity,2147483648]) assert.equal(_mm_cvtss_si32(x),-2147483648);
assert.equal(clamp(140000,-131071,131071),131071);
assert.equal(clamp(-140000,-131071,131071),-131071);
const out=new Int32Array(262143);
for(let i=-131071;i<=131071;i++) out[i+131071]=_mm_cvtss_si32(_mm_load_ss({value:i+0.5}));
process.stdout.write(Buffer.from(out.buffer));
'''],cwd=ROOT)
    assert len(js)==262143*4 and native==js
    print('262143 native input conversions matched')
