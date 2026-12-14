"""Exercise original snapshot allocation or save enumeration in Chromium."""
import argparse
import functools
import json
import os
import threading

from playwright.sync_api import sync_playwright
from verify_original_con_gamevars import PROFILE, ROOT, ProbeServer, QuietHandler


PROBE = r'''async base => {
  const {NativeRuntime} = await import('/runtime/index.mjs');
  const runtime = new NativeRuntime({renderer:'canvas2d', memoryBytes:16<<20});
  runtime.bindSourceMemory();
  const release = (await import(base+'/browser-abi/libc_provider.mjs')).bindBrowserC(runtime);
  try {
    const layer = await import(base+'/source/build/src/baselayer.cpp.mjs');
    const save = await import(base+'/source/duke3d/src/savegame.cpp.mjs');
    layer.engineSetupAllocator();
    const count = () => runtime.heap.allocations.size;
    const baseline = count();
    save.SV_AllocSnap(1);
    if (count() !== baseline+3) throw Error('Expected all three original snapshot allocations');
    save.SV_AllocSnap(0);
    if (count() !== baseline+2) throw Error('Snapshot replacement leaked the previous allocation');
    save.sv_freemem();
    save.sv_freemem();
    if (count() !== baseline) throw Error('Snapshot teardown leaked or double-freed an allocation');
    return {original_allocation_and_teardown_verified:true, allocations_by_mode:[3,2],
            repeated_teardown_verified:true, scope:'startup zero-size snapshot state'};
  } finally {
    release();
    runtime.close();
  }
}'''

SAVE_HEADER_PROBE = r'''async base => {
  const {NativeRuntime} = await import('/runtime/index.mjs');
  const {sourceSizedBytes} = await import('/runtime/source_bytes.mjs');
  const runtime = new NativeRuntime({renderer:'canvas2d',memoryBytes:16<<20});
  runtime.bindSourceMemory();
  const release = (await import(base+'/browser-abi/libc_provider.mjs')).bindBrowserC(runtime);
  try {
    const {engineSetupAllocator} = await import(base+'/source/build/src/baselayer.cpp.mjs');
    const save = await import(base+'/source/duke3d/src/savegame.cpp.mjs');
    const ensure=(value,message)=>{if(!value)throw Error(message);};
    engineSetupAllocator();
    save.ReadSaveGameHeaders();
    ensure(save.g_nummenusaves===0,'Original save enumeration on an empty filesystem');
    const encoder=new TextEncoder(),decoder=new TextDecoder();
    const expected=[['save0001.esv','First source save'],['save0002.esv','Second source save']];
    for(const [filename,title] of expected){
      const bytes=new Uint8Array(328);
      bytes.set(encoder.encode('E32SAVEGAME'));
      bytes.set([1,7,8],11);
      new DataView(bytes.buffer).setUint16(14,348,true);
      bytes.set(encoder.encode(title),36);
      runtime.fs.writeFile('/'+filename,bytes);
    }
    save.ReadSaveGameHeaders();
    ensure(save.g_nummenusaves===expected.length,'Original save enumeration did not return both original-format headers: '+save.g_nummenusaves);
    const stride=296, table=sourceSizedBytes(save.g_menusaves,stride*expected.length,runtime.heap);
    const cString=bytes=>decoder.decode(bytes.slice(0,bytes.indexOf(0)));
    const found=[];
    for(let index=0;index<expected.length;index++){
      const row=table.subarray(index*stride,(index+1)*stride);
      const title=cString(row.subarray(0,32)),path=cString(row.subarray(32,288)).replaceAll('\\','/');
      ensure((row[292]&12)===0,'Current-format save header was marked old or unreadable');
      found.push([path.split('/').at(-1),title]);
    }
    ensure(JSON.stringify(found.sort())===JSON.stringify(expected),'Original save entries differ: '+JSON.stringify(found));
    return {original_ReadSaveGameHeaders_executed:true,empty_filesystem_verified:true,
            original_save_entries:found,original_record_stride:stride};
  } finally {
    release();
    runtime.close();
  }
}'''


def run_browser_probe(probe):
    handler = functools.partial(QuietHandler, directory=ROOT)
    with ProbeServer(('127.0.0.1', 0), handler) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        origin = f'http://127.0.0.1:{server.server_port}'
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(
                    executable_path=os.environ.get('EDUKE_CHROMIUM_EXECUTABLE'), headless=True)
                page = browser.new_page()
                page.goto(origin + '/engine-player.html')
                result = page.evaluate(probe, origin + '/' + PROFILE['boot_module_root'])
                result['chromium_version'] = browser.version
                browser.close()
        finally:
            server.shutdown()
    return result


if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--save-headers',action='store_true')
    args=parser.parse_args()
    result=run_browser_probe(SAVE_HEADER_PROBE if args.save_headers else PROBE)
    report='dec13-original-save-headers-browser.json' if args.save_headers else 'nov18-original-demo-snapshot-heap.json'
    (ROOT / 'reports' / report).write_text(
        json.dumps(result, indent=2) + '\n', encoding='utf-8')
    if args.save_headers:
        print(json.dumps(result))
    else:
        print('PASS original demo snapshot allocation, replacement, and teardown in Chromium')
