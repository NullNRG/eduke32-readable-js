#!/usr/bin/env python3
"""Native parity for cv-qualified aggregates found through late call closure."""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]


def run(cmd, cwd):
    result = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, timeout=60)
    assert result.returncode == 0, (cmd, result.stdout[-1200:], result.stderr[-1200:])
    return result.stdout


with tempfile.TemporaryDirectory(prefix='eduke-late-const-aggregate-') as temp:
    root = Path(temp)
    (root / 'unit.cpp').write_text('''
struct A { int x; };
struct B { int y; };
typedef struct { int n; union { A *a; B *b; }; int *tail; } state_t;
static state_t vm;
int compute(int n) {
    A a = {n}; A b = {n+9}; int t = n*2;
    state_t const newVMstate = {n+1, {&a}, &t};
    state_t const oldVMstate = {n+2, {&b}, &t};
    vm = oldVMstate;
    struct { state_t state; int value; } const saved = {vm, n+7};
    vm = newVMstate;
    int result = vm.a->x + vm.n + *vm.tail + (vm.b == (B*)&a);
    vm = saved.state;
    return result + vm.a->x + saved.value;
}
extern "C" int entry(int n) { return compute(n); }
''', encoding='utf-8')
    (root / 'native.cpp').write_text('''
#include <stdio.h>
extern "C" int entry(int);
int main() { for (int i=-128; i<128; ++i) printf("%d\\n", entry(i)); }
''', encoding='utf-8')
    native = root / ('native.exe' if sys.platform == 'win32' else 'native')
    run(['clang++', '-std=gnu++14', 'unit.cpp', 'native.cpp', '-o', str(native)], root)
    expected = run([str(native)], root).splitlines()
    run([sys.executable, str(ROOT / 'tools/source_ast_to_js.py'), '--root', str(root),
         '--source', 'unit.cpp', '--out-dir', str(root / 'out'), '--filter', 'entry',
         '--exact-filter', '--dependency-closure', '--require-record-layouts'], ROOT)
    manifest = json.loads((root / 'out/unit.cpp.manifest.json').read_text())
    definitions = {row['name']: row for row in manifest['definitions']}
    assert definitions['entry']['status'] == 'source-first', definitions['entry']
    assert definitions['compute']['status'] == 'source-first', definitions['compute']
    assert 'state_t' in manifest['pod_record_closure']['proven'], manifest['pod_record_closure']
    module = (root / 'out/unit.cpp.mjs').as_uri()
    script = 'import('+json.dumps(module)+').then(m=>{for(let i=-128;i<128;i++) console.log(m.entry(i))})'
    actual = run(['node', '--input-type=module', '-e', script], root).splitlines()
    assert actual == expected
    print('PASS late const aggregate closure, 256 native/Node VM snapshot comparisons')
