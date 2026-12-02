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
  const engine = await import(new URL('source/build/src/engine.cpp.mjs', base));
  const glyph = engine.tilesiz[first + 32];
  glyph.x = 7;
  glyph.y = 8;
  const reciprocal = osd.__cxx_global_cell_675a671ba8b11019fd9494af();
  const roundedEven = value => value % 1 === 0.5 ? (Math.floor(value) + 1) & ~1 : Math.round(value);
  for (const ratio of [0.5, 1, 1.5]) {
    reciprocal.value = ratio;
    for (let pixels = 0; pixels < 256; pixels++) {
      assert.equal(osd.dukeConsoleGetColumnWidth(pixels), roundedEven(Math.trunc(pixels / 7) * ratio));
      assert.equal(osd.dukeConsoleGetRowHeight(pixels), roundedEven(Math.trunc(pixels / 9) * ratio));
    }
  }
  const { sourceAddressSpace } = await import('../tools/source_address_runtime.mjs');
  const platform = await import(new URL('source/build/src/sdlayer.cpp.mjs', base));
  const frame = new Uint8Array(128).fill(0x55);
  platform.__cxx_global_cell_f0c9c3446e396d6353338d7e().value = sourceAddressSpace.encode(frame);
  platform.__cxx_global_cell_56606cfee73eb8d6c7d57541().value = 8;
  engine.__cxx_global_cell_ce636929c03d679219ea2982().value = 16;
  engine.editorcolors[16] = 0;
  osd.dukeConsoleClearBackground(0, 0);
  assert.deepEqual(frame.slice(0, 112), new Uint8Array(112));
  assert.deepEqual(frame.slice(112), new Uint8Array(16).fill(0x55));
  console.log('Original console lookup, 1,536 dimension comparisons and bounded framebuffer clear passed.');
} finally {
  release();
  runtime.close();
}
