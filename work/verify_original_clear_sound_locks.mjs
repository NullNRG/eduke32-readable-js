import assert from 'node:assert/strict';
import { NativeRuntime } from '../runtime/index.mjs';

const base = new URL('../factory-output/source-first/browser-classic/browser-modules/', import.meta.url);
const runtime = new NativeRuntime({ memoryBytes: 16 << 20 });
const release = (await import(new URL('browser-abi/libc_provider.mjs', base))).bindBrowserC(runtime);
try {
  const audio = await import(new URL('source/duke3d/src/sounds.cpp.mjs', base));
  const { rts_lumplockbyte } = await import(new URL('source/duke3d/src/rts.cpp.mjs', base));
  const highest = audio.__cxx_global_cell_ee31083067930f45ce0bf187();
  const sounds = audio.__cxx_global_cell_967815c905458390bb332151();
  const values = [0, 1, 127, 198, 199, 200, 201, 254, 255];
  const locks = values.map(value => {
    // Clang's selected layout places the lock byte at 41 of 48 bytes.
    const bytes = new Uint8Array(48);
    bytes[41] = value;
    return bytes;
  });
  highest.value = locks.length - 1;
  sounds.value = locks;
  rts_lumplockbyte.set(values);
  audio.S_ClearSoundLocks();
  const expected = values.map(value => value >= 200 && value < 255 ? 199 : value);
  assert.deepEqual(Array.from(rts_lumplockbyte.slice(0, values.length)), expected);
  assert.deepEqual(locks.map(bytes => bytes[41]), expected);
  console.log('Original S_ClearSoundLocks passed both lock tables at nine byte boundaries.');
} finally {
  release();
  runtime.close();
}
