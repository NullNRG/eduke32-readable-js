import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { NativeRuntime } from '../runtime/index.mjs';

const base = new URL('../factory-output/source-first/browser-classic/browser-modules/', import.meta.url);
const runtime = new NativeRuntime({ memoryBytes: 16 << 20 });
const release = (await import(new URL('browser-abi/libc_provider.mjs', base))).bindBrowserC(runtime);
try {
  const engineURL = new URL('source/build/src/engine.cpp.mjs', base);
  const engine = await import(engineURL);
  const manifest = JSON.parse(await readFile(new URL('engine.cpp.manifest.json', engineURL), 'utf8'));
  const ctorRow = manifest.definitions.find(row => row.name === '__source_byte_ctor_fe93580455878c39fce7');
  const schema = ctorRow.original_byte_constructor.receiver_schema;
  assert.equal(schema.size, 52);
  assert.equal(schema.align, 1);
  assert.equal(schema.fields.clock.offset, 36);

  const helperURL = new URL('../tools/source_aggregate_runtime.mjs', import.meta.url);
  const code = (await readFile(helperURL, 'utf8')).replaceAll(/from '(\.\/[^']+)'/g,
    (_, specifier) => 'from ' + JSON.stringify(new URL(specifier, helperURL).href));
  const payload = Buffer.from(code + '\nexport { cByteRecordNDArray };').toString('base64');
  const { cByteRecordNDArray } = await import('data:text/javascript;base64,' + payload);
  const bytes = new Uint8Array(52 * 3);
  const sprites = cByteRecordNDArray(schema, [3], {}, [], bytes);
  for (let i = 0; i < sprites.length; i++) {
    const entry = sprites[i];
    entry.clock.ticksS32 = 1n << 48n;
    entry.clock.wholeTicks = 65536;
    entry.picnum = 124 + i;
    engine[ctorRow.name](entry);
    assert.equal(entry.clock.ticksS32, 0n);
    assert.equal(entry.clock.wholeTicks, 0);
    assert.equal(entry.picnum, 124 + i);
    assert.equal(new DataView(bytes.buffer).getBigInt64(i * 52 + 36, true), 0n);
  }
  console.log('Original sprite constructors updated unaligned ClockTicks in all three packed slots.');
} finally {
  release();
  runtime.close();
}
