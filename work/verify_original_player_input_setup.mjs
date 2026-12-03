import assert from 'node:assert/strict';
import { NativeRuntime } from '../runtime/index.mjs';
import { sourceAddressSpace } from '../tools/source_address_runtime.mjs';

const base = new URL('../factory-output/source-first/browser-classic/browser-modules/', import.meta.url);
const runtime = new NativeRuntime({ memoryBytes: 16 << 20 });
const release = (await import(new URL('browser-abi/libc_provider.mjs', base))).bindBrowserC(runtime);
try {
  await import(new URL('source/build/src/engine.cpp.mjs', base));
  const { P_SetupMiscInputSettings, idle } = await import(new URL('source/duke3d/src/game.cpp.mjs', base));
  const globals = await import(new URL('source/duke3d/src/global.cpp.mjs', base));
  const multiplayer = await import(new URL('source/build/src/mmulti.cpp.mjs', base));
  multiplayer.__cxx_global_cell_04adffdeab684b9c52206917().value = 0;
  const settings = globals.__cxx_global_cell_f0a85e81a4cdc5b0ffa6b6ba().value;
  const player = globals.g_player.resolve();
  // These byte ranges come from Clang's selected playerdata_t and DukePlayer_t layouts.
  const storage = new Uint8Array(640).fill(0xa5);
  new DataView(player.buffer).setBigUint64(player.offset, sourceAddressSpace.encode(storage), true);
  for (const [aim, autoAim, weaponSwitch] of [[0, 0, 0], [1, 2, 3], [1, 1, 7], [0, 2, 2]]) {
    settings.mouseaiming = aim;
    settings.config.AutoAim = autoAim;
    settings.weaponswitch = weaponSwitch;
    P_SetupMiscInputSettings();
    const expected = new Uint8Array(640).fill(0xa5);
    expected.set([aim, autoAim, weaponSwitch], 589);
    assert.deepEqual(storage, expected);
  }
  idle(0);
  idle(1);
  console.log('Original input synchronization and Node idle timing passed.');
} finally {
  release();
  runtime.close();
}
