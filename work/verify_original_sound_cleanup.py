"""Compare the original audio cleanup RTS-completion path with native C++."""
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

from original_probe_evidence import current_inputs, unchanged_inputs
from verify_original_demo_snapshot_heap import ROOT, run_browser_probe
from verify_original_vm_array_access import function


PROBE = r'''async base => {
    const {NativeRuntime} = await import('/runtime/index.mjs');
    const runtime = new NativeRuntime({renderer:'canvas2d', memoryBytes:16<<20});
    runtime.bindSourceMemory();
    const release = (await import(base+'/browser-abi/libc_provider.mjs')).bindBrowserC(runtime);
    try {
        const sounds = await import(base+'/source/duke3d/src/sounds.cpp.mjs');
        const rts = await import(base+'/source/duke3d/src/rts.cpp.mjs');
        const names = PRIVATE_BINDINGS;
        const read = sounds[names.freeSlotReadIndex]().value;
        const write = sounds[names.freeSlotWriteIndex]().value;
        const local = sounds[names.localQueueIndex]();
        const queue = sounds.freeSlotQueue;
        const locks = rts.rts_lumplockbyte;
        for (let i=0;i<11;i++) locks[i]=196+i;
        const snapshot = () => [read[0],write[0],local.value,...locks,...queue].join(',');
        const rows = [snapshot()];
        let next=0;
        for (const count of [1,17,32,70,64,1,5,0]) {
            for (let i=0;i<count;i++,next++) {
                const sound=next%9===0 ? BigInt(MUSIC_CALLBACK) : -BigInt(1+next%10);
                sounds.S_Callback(sound);
            }
            sounds.S_Cleanup();
            rows.push(snapshot());
        }
        return {rows};
    } finally { release(); runtime.close(); }
}'''


def main():
    profile=json.loads((ROOT/'tools/browser_classic_profile.json').read_text())
    source=ROOT/profile['prepared_source_root']/'source/duke3d/src'
    sounds=(source/'sounds.cpp').read_text()
    header=(source/'sounds.h').read_text()
    declarations='\n'.join(re.findall(r'(?m)^static uint32_t freeSlotQueue\[MAXVOICES\];$|'
                                       r'^static std::atomic<uint32_t> freeSlotReadIndex, freeSlotWriteIndex;$|'
                                       r'^static uint32_t localQueueIndex;$',sounds))
    assert len(declarations.splitlines())==3,declarations
    constants=dict(re.findall(r'(?m)^#define\s+(MUSIC_ID|MAXVOICES)\s+(-?\d+)\s*$',header))
    assert set(constants)=={'MUSIC_ID','MAXVOICES'}
    # The native fixture executes the literal source prefix and RTS branch.
    # Non-RTS callbacks are outside this test and abort if accidentally reached.
    cleanup=function(sounds,'void S_Cleanup(void)')
    stop=cleanup.index('        // num + (MAXSOUNDS*MAXSOUNDINSTANCES)')
    cleanup=cleanup[:stop]+'        std::abort();\n    }\n}\n'
    native='\n'.join(['#include <atomic>','#include <cstdint>','#include <cstdio>','#include <cstdlib>',
                      *(f'#define {k} {v}' for k,v in constants.items()), '#define CACHE1D_LOCKED 200',
                      '#define Bassert(x) ((void)0)','#define LOG_F(...) std::abort()',
                      'static int klabs(int n) { return std::abs(n); }','char rts_lumplockbyte[11];',
                      declarations,function(sounds,'void S_Callback(intptr_t num)'),cleanup])+r'''
static void snapshot() {
    printf("%u,%u,%u", freeSlotReadIndex.load(), freeSlotWriteIndex.load(), localQueueIndex);
    for (auto value:rts_lumplockbyte) printf(",%u", (unsigned)value);
    for (auto value:freeSlotQueue) printf(",%u", value);
    puts("");
}
int main() {
    for(int i=0;i<11;i++)rts_lumplockbyte[i]=196+i;
    snapshot();
    unsigned next=0;
    int counts[]={1,17,32,70,64,1,5,0};
    for (int count:counts) {
        for(int i=0;i<count;i++,next++) S_Callback(next%9==0 ? MUSIC_ID : -intptr_t(1+next%10));
        S_Cleanup();snapshot();
    }
}
'''
    with tempfile.TemporaryDirectory(prefix='original-sound-cleanup-') as temp:
        unit=Path(temp)/'oracle.cpp'; executable=Path(temp)/('oracle.exe' if os.name=='nt' else 'oracle')
        unit.write_text(native,encoding='utf-8')
        subprocess.run(['clang++','-std=c++14','-funsigned-char','-DNDEBUG',unit,'-o',executable],check=True)
        expected=subprocess.check_output([executable],text=True).splitlines()
    manifest=ROOT/profile['boot_module_root']/'source/duke3d/src/sounds.cpp.manifest.json'
    rows={row['name']:row for row in json.loads(manifest.read_text())['definitions'] if row['status']=='source-first'}
    bindings={name:rows[name]['private_storage']['binding'] for name in ('freeSlotReadIndex','freeSlotWriteIndex','localQueueIndex')}
    inputs=current_inputs()
    actual=run_browser_probe(PROBE.replace('PRIVATE_BINDINGS',json.dumps(bindings)).replace('MUSIC_CALLBACK',constants['MUSIC_ID']))
    assert actual['rows']==expected, next(((i,a,b) for i,(a,b) in enumerate(zip(actual['rows'],expected)) if a!=b),None)
    report={'verified':True,'original_functions':['S_Callback','S_Cleanup'],'coverage':'RTS completion and ring wrap',
            'native_chromium_snapshots':len(expected),'native_chromium_values':sum(len(row.split(',')) for row in expected),
            'chromium_version':actual['chromium_version'],'gameplay_verified':False,**unchanged_inputs(inputs)}
    (ROOT/'reports/dec22-original-sound-cleanup.json').write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
    print('PASS original sound cleanup RTS path and ring wrap in Chromium')


if __name__=='__main__':main()
