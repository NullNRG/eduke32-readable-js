import assert from 'node:assert/strict';
import { NativeRuntime } from '../runtime/index.mjs';
import { sourceAddressSpace } from '../tools/source_address_runtime.mjs';

const base = new URL('../factory-output/source-first/browser-classic/browser-modules/', import.meta.url);
const runtime = new NativeRuntime({ memoryBytes: 16 << 20 });
const release = (await import(new URL('browser-abi/libc_provider.mjs', base))).bindBrowserC(runtime);
try {
  const { A_FindPlayer } = await import(new URL('source/duke3d/src/sector.cpp.mjs', base));
  const globals = await import(new URL('source/duke3d/src/global.cpp.mjs', base));
  const net = await import(new URL('source/duke3d/src/network.cpp.mjs', base));
  const multiplayer = await import(new URL('source/build/src/mmulti.cpp.mjs', base));
  net.__cxx_global_cell_3107730442a78d066f9d60b4().value = 0;
  globals.__cxx_global_cell_f0a85e81a4cdc5b0ffa6b6ba().value.multimode = 1;
  multiplayer.__cxx_global_cell_04adffdeab684b9c52206917().value = 0;

  // Clang's selected profile places DukePlayer_t.opos at +12 and
  // playerdata_t.ps at its first pointer slot.
  const playerStorage = new Uint8Array(640);
  const player = globals.g_player.resolve();
  new DataView(player.buffer).setBigUint64(player.offset, sourceAddressSpace.encode(playerStorage), true);
  const previousPosition = new Int32Array(playerStorage.buffer, 12, 3);
  const actor = new Uint8Array(44);
  const position = new Int32Array(actor.buffer, 0, 3);
  const distance = new Int32Array(1);
  for (let i = -128; i < 128; i++) {
    previousPosition.set([i * 7, i - 500, 13 * i]);
    position.set([10 - i, i * 2, i * 17]);
    const expected = Math.abs(previousPosition[0] - position[0]) + Math.abs(previousPosition[1] - position[1])
      + (Math.abs(previousPosition[2] - position[2] + (28 << 8)) >> 4);
    assert.equal(A_FindPlayer(actor, distance), 0);
    assert.equal(distance[0], expected);
  }
  assert.equal(A_FindPlayer(actor, null), 0);
  console.log('Original A_FindPlayer passed 256 single-player distance cases and a null output pointer.');
} finally {
  release();
  runtime.close();
}
