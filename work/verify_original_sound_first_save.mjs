import assert from 'node:assert/strict';
import { NativeRuntime } from '../runtime/index.mjs';

const base = new URL('../factory-output/source-first/browser-classic/browser-modules/', import.meta.url);
const runtime = new NativeRuntime({ memoryBytes: 16 << 20 });
const libc = await import(new URL('browser-abi/libc_provider.mjs', base));
const release = libc.bindBrowserC(runtime);
try {
  await import(new URL('source/duke3d/src/sounds.cpp.mjs', base));
  const { g_lastautosave } = await import(new URL('source/duke3d/src/savegame.cpp.mjs', base));
  assert.deepEqual(g_lastautosave.name, new Uint8Array(32));
  assert.deepEqual(g_lastautosave.path, new Uint8Array(256));
  assert.equal(g_lastautosave.isExt, 0);
  assert.equal(g_lastautosave.isValid(), false);
  g_lastautosave.path[0] = 65;
  assert.equal(g_lastautosave.isValid(), true);
  g_lastautosave.reset();
  assert.equal(g_lastautosave.isValid(), false);
  console.log('Original sound-first import and save constructor/reset passed.');
} finally {
  release();
  runtime.close();
}
