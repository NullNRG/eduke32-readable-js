"""Compare original EDuke32 audio completion callback and queue against native."""
import hashlib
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
        const queue = sounds.freeSlotQueue;
        const names = PRIVATE_BINDINGS;
        const read = sounds[names.freeSlotReadIndex]().value;
        const write = sounds[names.freeSlotWriteIndex]().value;
        if (read !== sounds.freeSlotReadIndex || write !== sounds.freeSlotWriteIndex)
            throw Error('Audio queue lost original read/write index identity');
        const rows = [[read[0], write[0], ...queue].join(',')];
        for (let i=0; i<300; ++i) {
            const sound = i%13===0 ? BigInt(MUSIC_CALLBACK) : (BigInt(i)<<36n) + BigInt(901*i-43017);
            sounds.S_Callback(sound);
            rows.push([read[0], write[0], ...queue].join(','));
        }
        return {rows};
    } finally { release(); runtime.close(); }
}'''


def main():
    profile = json.loads((ROOT/'tools/browser_classic_profile.json').read_text())
    source = ROOT/profile['prepared_source_root']/'source/duke3d/src'
    header = (source/'sounds.h').read_text()
    original = (source/'sounds.cpp').read_text()
    declarations = '\n'.join(re.findall(r'(?m)^static uint32_t freeSlotQueue\[MAXVOICES\];$|'
                                          r'^static std::atomic<uint32_t> freeSlotReadIndex, freeSlotWriteIndex;$', original))
    constants = dict(re.findall(r'(?m)^#define\s+(MUSIC_ID|MAXVOICES)\s+(-?\d+)\s*$', header))
    assert len(declarations.splitlines()) == 2 and set(constants) == {'MUSIC_ID', 'MAXVOICES'}
    native = '\n'.join(['#include <atomic>', '#include <cstdint>', '#include <cstdio>',
                        *(f'#define {name} {value}' for name, value in constants.items()), declarations,
                        function(original, 'void S_Callback(intptr_t num)')]) + r'''
static void print_queue() {
    printf("%u,%u", freeSlotReadIndex.load(), freeSlotWriteIndex.load());
    for (auto value : freeSlotQueue) printf(",%u", value);
    puts("");
}
int main() {
    print_queue();
    for (int i=0; i<300; ++i) {
        const intptr_t sound = i%13==0 ? MUSIC_ID : (intptr_t(i)<<36) + 901*i - 43017;
        S_Callback(sound);
        print_queue();
    }
}
'''
    with tempfile.TemporaryDirectory(prefix='original-sound-queue-') as temp:
        directory = Path(temp)
        unit, executable = directory/'oracle.cpp', directory/('oracle.exe' if os.name == 'nt' else 'oracle')
        unit.write_text(native, encoding='utf-8')
        subprocess.run(['clang++', '-std=c++14', '-DNDEBUG', unit, '-o', executable], check=True)
        expected = subprocess.check_output([executable], text=True).splitlines()
    manifest = ROOT/profile['boot_module_root']/'source/duke3d/src/sounds.cpp.manifest.json'
    rows = {row['name']: row for row in json.loads(manifest.read_text())['definitions'] if row['status'] == 'source-first'}
    bindings = {name: rows[name]['private_storage']['binding'] for name in ('freeSlotReadIndex', 'freeSlotWriteIndex')}
    probe = PROBE.replace('PRIVATE_BINDINGS', json.dumps(bindings)).replace('MUSIC_CALLBACK', constants['MUSIC_ID'])
    inputs = current_inputs()
    actual = run_browser_probe(probe)
    assert actual['rows'] == expected, next((i for i, (a, b) in enumerate(zip(actual['rows'], expected)) if a != b), None)
    report = {'verified': True, 'original_function': rows['S_Callback']['source_name'],
              'queue_capacity': int(constants['MAXVOICES']), 'original_callback_cases': 300,
              'music_callbacks_ignored': len(range(0, 300, 13)), 'chromium_version': actual['chromium_version'],
              'native_oracle_sha256': hashlib.sha256(native.encode()).hexdigest(),
              'results_sha256': hashlib.sha256(json.dumps(expected).encode()).hexdigest(),
              'gameplay_verified': False, **unchanged_inputs(inputs)}
    (ROOT/'reports/dec15-original-sound-queue.json').write_text(json.dumps(report, indent=2)+'\n', encoding='utf-8')
    print('PASS 300 original audio completion callbacks in Chromium with native queue indexes and slots')


if __name__ == '__main__':
    main()
