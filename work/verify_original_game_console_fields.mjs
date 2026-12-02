import assert from 'node:assert/strict';
import { NativeRuntime } from '../runtime/index.mjs';

const base = new URL('../factory-output/source-first/browser-classic/browser-modules/', import.meta.url);
const runtime = new NativeRuntime({ memoryBytes: 16 << 20 });
const release = (await import(new URL('browser-abi/libc_provider.mjs', base))).bindBrowserC(runtime);
try {
  const osd = await import(new URL('source/duke3d/src/osdfuncs.cpp.mjs', base));
  const tiles = await import(new URL('source/duke3d/src/dnames.cpp.mjs', base));
  const first = tiles.__cxx_global_cell_422622c8cb49e6e2f50691e9().value;
  const last = tiles.__cxx_global_cell_36ae8e7e0609e1ba98b670b6().value;
  for (let ch = 0; ch < 128; ch++) {
    const tile = first + ch - 33;
    assert.equal(osd.GAME_getchartile(ch), tile < first || tile > last ? -1 : tile);
    assert.equal(osd.GAME_isspace(ch), Number(ch === 32 || ch === 9));
  }
  const scale = osd.__cxx_global_cell_c050ad972e45044e662a1262();
  assert.equal(scale.value, 1);
  scale.value = 1.5;
  assert.equal(osd.osdscale, 1.5);
  console.log('Original console tile and spacing checks passed for 128 characters. Scale storage is shared.');
} finally {
  release();
  runtime.close();
}
