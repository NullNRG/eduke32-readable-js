"""Execute original menu input acquisition on a controlled player in Chromium."""
import json

from verify_original_demo_snapshot_heap import ROOT, run_browser_probe


PROBE = r'''async base => {
  const {NativeRuntime} = await import('/runtime/index.mjs');
  const {sourceAddressSpace} = await import('/tools/source_address_runtime.mjs');
  const {sourceSizedBytes} = await import('/runtime/source_bytes.mjs');
  const runtime = new NativeRuntime({renderer:'canvas2d',memoryBytes:16<<20});
  runtime.bindSourceMemory();
  const releaseC = (await import(base+'/browser-abi/libc_provider.mjs')).bindBrowserC(runtime);
  const releaseSDL = (await import(base+'/browser-abi/sdl_provider.mjs')).bindBrowserSDL(runtime);
  const check = (value,message) => {if (!value) throw Error(message);};
  try {
    const layer = await import(base+'/source/build/src/baselayer.cpp.mjs');
    const engine = await import(base+'/source/build/src/engine.cpp.mjs');
    const duke = base+'/source/duke3d/src/';
    const {g_player} = await import(duke+'global.cpp.mjs');
    const menus = await import(duke+'menus.cpp.mjs');
    layer.engineSetupAllocator();
    check(engine.enginePreInit()===0,'Original engine pre-initialization');
    const slots = menus.MEOSN_NetLevels;
    check(slots.length===7 && slots.every(row=>row.length===64),'Original menu array dimensions');
    const bytes=sourceSizedBytes(slots,7*64*8,runtime.heap);
    check(bytes.every(byte=>byte===0),'Original menu pointer array was not zero initialized');
    const marker = Uint8Array.of(65,0);
    slots[1][5] = marker;
    const view = new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    check(view.getBigUint64((64+5)*8,true)===sourceAddressSpace.encode(marker),'Original menu row did not share its pointer slot');
    slots[1][5] = null;
    const player = new Uint8Array(640).fill(0xa5);
    const slot = g_player.resolve();
    new DataView(slot.buffer).setBigUint64(slot.offset,sourceAddressSpace.encode(player),true);
    for (const mode of [0,4,12,0xff]) {
      player[598] = mode;
      const expected = player.slice();
      expected[598] |= 1;
      layer.keySetState(30,1);
      check(layer.keyGetState(30)===1,'Original test key was not pressed');
      menus.Menu_Open(0);
      check(expected.every((value,index)=>value===player[index]),'Original menu flags or player storage changed unexpectedly');
      check(layer.keyGetState(30)===0,'Original menu did not clear the pressed key');
    }
    const hash = await import(base+'/source/build/src/hash.cpp.mjs');
    const script = await import(duke+'gamedef.cpp.mjs');
    const variables = await import(duke+'gamevars.cpp.mjs');
    hash.hash_init(script.h_gamevars);
    const logoFlags = menus.G_GetLogoFlags__header_90cc3c201591;
    check(logoFlags()===255,'Original menu logo flags default');
    variables.Gv_NewVar(Uint8Array.from([...new TextEncoder().encode('LOGO_FLAGS'),0]),19n,0);
    check(logoFlags()===19,'Original menu logo flags did not read the CON variable');
    variables.Gv_Clear();
    return {original_menu_open_executed:true,player_mode_cases:4,pressed_key_cleared:true,
            original_level_array_dimensions:[7,64],shared_level_pointer_slot_verified:true,
            original_logo_flags_cases:[255,19]};
  } finally {
    releaseC();
    releaseSDL();
    runtime.close();
  }
}'''


if __name__ == '__main__':
    result = run_browser_probe(PROBE)
    (ROOT / 'reports/dec07-original-menu-input-logo.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')
    print(json.dumps(result))
