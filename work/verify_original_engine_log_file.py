"""Verify original engineSetLogFile against the browser VFS and original OSD."""
import json

from verify_original_demo_snapshot_heap import ROOT, run_browser_probe


PROBE = r'''async base => {
  const {NativeRuntime} = await import('/runtime/index.mjs');
  const {sourceSizedBytes} = await import('/runtime/source_bytes.mjs');
  const {sourceAddressSpace} = await import('/tools/source_address_runtime.mjs');
  const runtime = new NativeRuntime({renderer:'canvas2d', memoryBytes:16<<20});
  runtime.bindSourceMemory();
  const releaseC = (await import(base+'/browser-abi/libc_provider.mjs')).bindBrowserC(runtime);
  const releaseSDL = (await import(base+'/browser-abi/sdl_provider.mjs')).bindBrowserSDL(runtime);
  const check = (value,message) => { if (!value) throw Error(message); };
  const cString = value => new TextEncoder().encode(value+'\0');
  const build = base+'/source/build/src/';
  try {
    const layer = await import(build+'baselayer.cpp.mjs');
    const engine = await import(build+'engine.cpp.mjs');
    const osd = await import(build+'osd.cpp.mjs');
    const state = await import(build+'loguru.cpp.mjs');
    const log = await import(base+'/browser-abi/loguru_provider.mjs');
    layer.engineSetupAllocator();
    check(engine.enginePreInit() === 0,'Original engine pre-initialization');
    osd.OSD_Init();

    let replaced = 0;
    log.loguru_add_callback(cString('engine'),()=>{},null,7,()=>{replaced++;});
    layer.engineSetLogFile(cString('log-session/eduke32.log'),2,0);
    check(replaced===1,'Original engine callback replacement did not close the previous sink');
    check(state.g_stderr_verbosity===2 && state.current_verbosity_cutoff()===2,'Original cutoff not shared');
    const sourceFile = runtime.heap.writeCString('source-probe');
    try { log.loguru_log(2,sourceSizedBytes(sourceFile,13,runtime.heap),29,'probe-record-%d',173); }
    finally { runtime.heap.free(sourceFile); }
    log.loguru_log(3,'source-probe',31,'ignored-173');
    const decode = bytes => new TextDecoder().decode(bytes.slice());
    const file = decode(runtime.fs.readFile('log-session/eduke32.log'));
    check(file.includes('source-probe:29 probe-record-173\n') && !file.includes('ignored-173'),'Browser log file contents');
    osd.OSD_UpdateDrawBuffer(false);
    // Clang puts osdmain_t.text.buf at byte 32 in the LP64 object.
    const osdStorage = sourceSizedBytes(osd.osd,40,runtime.heap);
    const textPointer = new DataView(osdStorage.buffer,osdStorage.byteOffset,40).getBigUint64(32,true);
    const text = decode(sourceSizedBytes(sourceAddressSpace.decode(textPointer),32768,runtime.heap));
    check(text.includes('probe-record-173') && !text.includes('ignored-173'),'Original console callback did not deliver the message');
    return {original_engineSetLogFile_executed:true, callback_replaced:true, original_osd_message_verified:true,
            vfs_log_verified:true, filtered_message_absent:true, original_cutoff:state.current_verbosity_cutoff()};
  } finally {
    releaseC();
    releaseSDL();
    runtime.close();
  }
}'''


if __name__ == '__main__':
    result = run_browser_probe(PROBE)
    (ROOT / 'reports/dec04-original-engine-log-file.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')
    print(json.dumps(result))
