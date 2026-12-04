"""Load two original GRP sound entries through the original startup cache."""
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
  const check = (result, message) => { if (!result) throw Error(message); };
  const cString = value => new TextEncoder().encode(value+'\0');
  const view = bytes => new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const bytesFrom = (value,size) => sourceSizedBytes(value,size,runtime.heap);
  const build = base+'/source/build/src/';
  try {
    const layer = await import(build+'baselayer.cpp.mjs');
    const engine = await import(build+'engine.cpp.mjs');
    const osd = await import(build+'osd.cpp.mjs');
    const vfs = await import(build+'vfs.cpp.mjs');
    const {g_cache,initBuffer__cxx_instance_f5bf267877099b7e3273:initCache} = await import(build+'cache1d.cpp.mjs');
    const audio = await import(base+'/source/duke3d/src/sounds.cpp.mjs');

    layer.engineSetupAllocator();
    check(engine.enginePreInit() === 0, 'Original engine startup failed');
    osd.OSD_Init();
    const response = await fetch('/input-data/DUKE3D.GRP');
    check(response.ok, 'Original GRP unavailable');
    const archive = new Uint8Array(await response.arrayBuffer());
    runtime.fs.mountBytes('DUKE3D.GRP',archive);
    check(vfs.initgroupfile(cString('DUKE3D.GRP')) === 0,'Original GRP mount failed');
    const wanted = [[1,'PISTOL.VOC'],[4,'KICKHIT.VOC']];
    const directory = view(archive), count = directory.getUint32(12,true);
    const expected = new Map();
    let offset = 16 + count*16;
    for (let i=0; i<count; i++) {
      const name = new TextDecoder().decode(archive.subarray(16+i*16,28+i*16)).replace(/\0.*$/,'');
      const size = directory.getUint32(28+i*16,true);
      if (wanted.some(([,filename])=>filename===name)) expected.set(name,archive.subarray(offset,offset+size));
      offset += size;
    }

    const capacity = 1<<20;
    initCache.call(g_cache,BigInt(runtime.heap.malloc(capacity)),capacity,0);
    audio.cacheAllSounds();
    for (const [id,name] of wanted) {
      check(expected.has(name),'Original GRP sample missing: '+name);
      check(audio.S_DefineSound(id,cString(name),0,0,1,0,0,1) === 0,'Original sound definition failed: '+name);
    }
    const slots = view(bytesFrom(audio.g_sounds,(audio.g_highestSoundIdx+1)*8));
    const record = id => view(bytesFrom(sourceAddressSpace.decode(slots.getBigUint64(id*8,true)),48));
    // Original LP64 sound_t layout. Inputs were created by S_DefineSound.
    const cachePointer = id => record(id).getBigUint64(8,true);
    check(wanted.every(([id])=>cachePointer(id)===0n),'Unexpected initial cache pointers');
    audio.cacheAllSounds();
    const pointers = wanted.map(([id])=>cachePointer(id));
    for (const [id,name] of wanted) {
      const sample = expected.get(name), bytes = bytesFrom(sourceAddressSpace.decode(cachePointer(id)),sample.length);
      check(record(id).getInt32(24,true)===sample.length,'Original length differs for '+name);
      check(sample.every((value,index)=>bytes[index]===value),'Original bytes differ for '+name);
    }
    audio.cacheAllSounds();
    check(wanted.every(([id],index)=>cachePointer(id)===pointers[index]),'Cache reload replaced a populated record');
    return {original_sound_cache_executed:true, samples:wanted.map(([,name])=>({name,bytes:expected.get(name).length})),
            original_cached_pointers_preserved:true};
  } finally {
    releaseC();
    releaseSDL();
    runtime.close();
  }
}'''


if __name__ == '__main__':
    result = run_browser_probe(PROBE)
    (ROOT / 'reports/dec04-original-sound-cache.json').write_text(json.dumps(result, indent=2)+'\n', encoding='utf-8')
    print(json.dumps(result))
