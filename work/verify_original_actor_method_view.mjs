import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { NativeRuntime } from '../runtime/index.mjs';
import { sourceAddressSpace } from '../tools/source_address_runtime.mjs';

const base = new URL('../factory-output/source-first/browser-classic/browser-modules/', import.meta.url);
const runtime = new NativeRuntime({ memoryBytes: 16 << 20 });
const c = await import(new URL('browser-abi/libc_provider.mjs', base));
const release = c.bindBrowserC(runtime);
try {
  const { actor } = await import(new URL('source/duke3d/src/global.cpp.mjs', base));
  const build = await import(new URL('source/build/src/clip.cpp.mjs', base));
  const vector = '__cxx_record_vec2_2150e186aab2ebda';
  const helper = new URL('../tools/source_aggregate_runtime.mjs', import.meta.url);
  const code = (await readFile(helper, 'utf8')).replaceAll(/from '(\.\/[^']+)'/g,
    (_, specifier) => 'from ' + JSON.stringify(new URL(specifier, helper).href));
  const testModule = Buffer.from(code + '\nexport { cBorrowRecordArray };').toString('base64');
  const { cBorrowRecordArray } = await import('data:text/javascript;base64,' + testModule);

  const { schema, dims } = JSON.parse(actor[Symbol.for('source-first.byte-record-array-layout/1')]);
  const union = schema.fields.bpos.byteRecord.fields.__cxx_anonymous_0.byteRecord;
  union.fields.xy.byteRecord.prototype = vector;
  const view = cBorrowRecordArray(actor, schema, dims, { [vector]: () => build[vector]().prototype });
  const original = actor[12].bpos.__cxx_anonymous_0;
  const lhs = view[12].bpos.__cxx_anonymous_0.xy;
  const rhs = view[2].bpos.__cxx_anonymous_0.xy;
  original.xy.x = 14;
  lhs.y = 17;
  rhs.x = 7;
  rhs.y = 13;
  const sum = lhs.__cxx_operator_cc94421f07fd7ecc(rhs);
  assert.deepEqual([sum.x, sum.y], [21, 30]);
  assert.equal(original.__cxx_anonymous_0.y, 17);
  assert.equal(sourceAddressSpace.encode(lhs), sourceAddressSpace.encode(original.xy));
  assert.equal(actor.length, 16384);
  console.log('Original actor storage, nested vec2 operator+, union alias and LP64 address passed.');
} finally {
  release();
}
