"""Exercise shared GrowArray storage and the packaged browser C stream adapter."""
import base64
import json
import re
import subprocess

from test_browser_entry import MODULES, ROOT, complete_grow_array


def test_services():
    directory = MODULES / 'source/build/src'
    fragment, = [f for f in directory.glob('*common*.mjs')
                 if 'class __cxx_record_GrowArray_' in f.read_text(encoding='utf8')]
    text = complete_grow_array(fragment.read_text(encoding='utf8'))
    assert complete_grow_array(text) == text
    factory, = re.findall(r'export function (__cxx_record_GrowArray_\w+)\(\)', text)
    text = re.sub(r'from "(\.[^"]+)"', lambda m: 'from '+json.dumps((directory/m[1]).resolve().as_uri()), text)
    entry = complete_grow_array((ROOT/'tools/source_pointer_span_runtime.mjs').read_text(encoding='utf8'))
    span = entry.split('const cxxPointerSpan = ', 1)[1].split('\n};', 1)[0] + '\n};'
    program = f"""
import assert from 'node:assert/strict';
import {{NativeRuntime}} from '{(ROOT/'runtime/index.mjs').as_uri()}';
import {{bindBrowserC, fflush}} from '{(MODULES/'browser-abi/libc_provider.mjs').as_uri()}';

const rt = new NativeRuntime({{memoryBytes:16<<20}});
rt.bindSourceMemory();
const release = bindBrowserC(rt);
const {{engineSetupAllocator}} = await import('{(directory/'baselayer.cpp.mjs').as_uri()}');
engineSetupAllocator();
const {{{factory}}} = await import('data:text/javascript;base64,{base64.b64encode(text.encode()).decode()}');
assert.equal(fflush(null), 0);
assert.equal(fflush(0), 0);
assert.throws(() => fflush(1234567), /Unsupported fflush/);
const list = new ({factory}())();
const before = rt.heap.allocations.size;
list.clear();
list.append(null);
assert.equal(list.size(), 1n);
const spanFor = {span}
const range = spanFor(list, 'data_', 'size_', 8);
assert.equal(range.length, 1);
assert.throws(() => range.get(1), RangeError);
assert.throws(() => range.get(-1), RangeError);
const slot = list.__cxx_operator_9b870cb68c30a1d7(0n);
assert.equal(slot.value, null);
slot.value = list.data_;
assert.equal(range.get(0), list.data_);
list.size_ = 2n;
assert.throws(() => spanFor(list, 'data_', 'size_', 8), RangeError);
list.size_ = 1n;
assert.equal(list.__cxx_operator_9b870cb68c30a1d7(0).value, list.data_);
slot.value = null;
assert.equal(list.capacity_, 1n);
assert.ok(list.data_);
assert.equal(rt.heap.allocations.size, before + 1);
list.clear();
list.clear();
assert.equal(list.data_, null);
assert.equal(list.size(), 0n);
assert.equal(list.capacity_, 0n);
assert.equal(rt.heap.allocations.size, before);
release();
"""
    subprocess.run(['node','--input-type=module'], input=program, text=True, check=True)
    print('Browser C flush and GrowArray lifetime checks passed')


if __name__ == '__main__':
    test_services()
