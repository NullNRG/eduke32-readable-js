"""Check original app_main configuration writes against its settings parser."""
import json

from verify_original_demo_snapshot_heap import run_browser_probe


PROBE = r'''async base => {
  const {NativeRuntime} = await import('/runtime/index.mjs');
  const {sourceCString} = await import('/runtime/source_bytes.mjs');
  const runtime = new NativeRuntime();
  runtime.bindSourceMemory();
  const release = (await import(base+'/browser-abi/libc_provider.mjs')).bindBrowserC(runtime);
  const encode = text => new TextEncoder().encode(text+'\0');
  try {
    (await import(base+'/source/build/src/baselayer.cpp.mjs')).engineSetupAllocator();
    const {CONFIG_WriteSetup} = await import(base+'/source/duke3d/src/config.cpp.mjs');
    const {ud,g_setupFileName} = await import(base+'/source/duke3d/src/global.cpp.mjs');
    const script = await import(base+'/source/mact/src/scriplib.cpp.mjs');
    const file = sourceCString(g_setupFileName,runtime.heap);
    ud.config.setupread = 0;
    CONFIG_WriteSetup(1);
    if (runtime.fs.exists(file)) throw Error('Config wrote before setup was read');
    ud.config.setupread = 1;
    ud.config.scripthandle = -1;
    ud.executions = 27;
    Object.assign(ud.setup,{bpp:8,xdim:640,ydim:480,fullscreen:1,forcesetup:1,noautoload:1});
    CONFIG_WriteSetup(1);
    const handle = script.SCRIPT_Load(g_setupFileName);
    if (handle < 0) throw Error('Original config did not create its setup file');
    const settings = [
      ['Misc','Executions',27], ['Setup','ForceSetup',1], ['Setup','NoAutoLoad',1],
      ['Screen Setup','ScreenBPP',8], ['Screen Setup','ScreenHeight',480],
      ['Screen Setup','ScreenMode',1], ['Screen Setup','ScreenWidth',640],
    ];
    try {
      for (const [section,key,expected] of settings) {
        const value = new Int32Array(1);
        if (script.SCRIPT_GetNumber(handle,encode(section),encode(key),value)!==0 || value[0]!==expected)
          throw Error('Original config mismatch for '+key);
      }
    } finally { script.SCRIPT_Free(handle); }
    return {original_function:'CONFIG_WriteSetup',flags:1,settings_verified:settings.length};
  } finally {release();runtime.close();}
}'''


if __name__ == '__main__':
    print(json.dumps(run_browser_probe(PROBE), indent=2))
