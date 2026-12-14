"""Diff the original Clang-selected memberwise assignment of packed static records."""
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[2]


def run(*arguments, env=None):
    result = subprocess.run(list(map(str, arguments)), cwd=ROOT, text=True, capture_output=True, timeout=75, env=env)
    assert result.returncode == 0, (result.stdout[-1800:], result.stderr[-3600:])
    return result.stdout


with tempfile.TemporaryDirectory(dir=ROOT / 'work', prefix='packed-memberwise-') as folder:
    root = Path(folder)
    (root / 'records.hpp').write_text("""
struct Vector {
    union {
        struct { int x, y; };
        int values[2];
    };
};
class Tick {
public:
    Tick(): Tick(17) {}
    explicit Tick(int n): value(n), checksum(n+3) {}
    Tick(Tick const &) = default;
    Tick &operator=(Tick const &other) {
        value=other.value;
        update();
        return *this;
    }
    int result() const { return checksum; }
private:
    void update() { checksum=value*5+21; }
    int value,checksum;
};
""")
    (root / 'unit.cpp').write_text("""
#include "records.hpp"
extern "C" int exercise(int n) {
#pragma pack(push, 1)
    static struct Storage { Vector a, b; short tag, flags; Tick tick; } entries[3];
#pragma pack(pop)
    auto &previous=entries[0];
    auto &active=entries[1+(n&1)];
    Vector const current={n, n*2};
    Tick const next(n);
    previous={current, previous.a, short(n+1), short(n*4), next};
    if (n&1) {
        active={previous.b,previous.a,short(n*2),short(n*5),previous.tick};
        active.tick=next;
    }
    return previous.a.values[1]+previous.b.x*1000+active.a.y*10000+previous.tag+previous.tick.result()+active.tick.result()*100;
}
""")
    (root / 'main.cpp').write_text("""
#include <cstdio>
extern "C" int exercise(int);
int main(){for(int n=-128;n<128;++n)std::printf("%d\\n",exercise(n));}
""")
    exe = root / 'oracle.exe'
    run('clang++', '-std=c++14', root / 'unit.cpp', root / 'main.cpp', '-o', exe)
    expected = run(exe).splitlines()
    # This source fixture needs no system headers. Keep the selected LP64
    # target without indexing the production sysroot for proof bytes.
    compiler_env = os.environ.copy()
    compiler_env.pop('EDUKE32_SYSROOT', None)
    for filtered in (False, True):
        out = root / str(filtered)
        args = [sys.executable, ROOT / 'tools/source_ast_to_js.py', '--root', root,
                '--source', 'unit.cpp', '--out-dir', out, '--require-record-layouts',
                '--header-dependency-closure']
        if filtered:
            args += ['--filter', 'exercise,Vector,Tick', '--exact-filter', '--dependency-closure',
                     '--dependency-query-limit', '8']
        run(*args, env=compiler_env)
        module = out / 'unit.cpp.mjs'
        rows = json.loads(module.with_suffix('.manifest.json').read_text())['definitions']
        entry = next(row for row in rows if row['name'] == 'exercise')
        assert entry['status'] == 'source-first', (entry, [(r["name"],r.get("reason")) for r in rows])
        script = root / 'run.mjs'
        script.write_text('import {exercise} from '+json.dumps(module.as_uri())+';\n'
                          'for(let n=-128;n<128;++n)console.log(exercise(n));\n')
        actual = run('node', script).splitlines()
        assert actual == expected, (actual[:5], expected[:5])
print('PASS 512 native/Node results for packed static memberwise assignment, union aliases, assignment side effects and retained state')
