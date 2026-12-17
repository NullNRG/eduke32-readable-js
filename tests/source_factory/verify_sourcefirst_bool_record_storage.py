"""Compare C++ bool object storage, array stride and union aliases with Node."""

import json
import os
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[2]
SOURCE = """
enum Direction { North, East, South, West };
struct Input {
    union { bool button, advance; };
    Direction direction;
};
struct InputState {
    Input input;
    int timer;
    bool cleared[4];
};
struct Axis { struct { int movement; } sample; short threshold; bool invert; };
static InputState state;
static Axis axes[9];
extern "C" Input *sample(int index, int movement, Direction direction, bool button) {
    axes[index].sample.movement = movement;
    axes[index].invert = button;
    state.cleared[1] = button;
    state.input.advance = button;
    state.input.direction = direction;
    return &state.input;
}
extern "C" bool pressed(const Input *input) { return input->button; }
"""
NATIVE = """
#include <cstdio>
#include "unit.cpp"
void bytes(const void *pointer, unsigned size) {
    auto data = static_cast<const unsigned char *>(pointer);
    for (unsigned i = 0; i < size; ++i) printf(",%u", unsigned(data[i]));
}
int main() {
    for (int i = 0; i < 9; ++i) {
        auto input = sample(i, -32767 + i * 7788, Direction(i % 4), i % 2 == 0);
        if (input != &state.input) return 1;
        printf("%d", pressed(input));
        bytes(&state, sizeof(state));
        bytes(&axes[i], sizeof(axes[i]));
        puts("");
    }
}
"""
BROWSER_INDEPENDENT = """
import assert from 'node:assert/strict';
import * as unit from INPUT_MODULE;
const cell = unit[PRIVATE_CELL]();
const recordBytes = Symbol.for('source-first.original-byte-record-storage/1');
const arrayBytes = Symbol.for('source-first.clang-byte-record-array/1');
assert.equal(cell.value, unit.state);
assert.equal(unit.axes[arrayBytes].length, 9 * AXIS_SIZE);
for (let i = 0; i < 9; i++) {
  const input = unit.sample(i, -32767 + i * 7788, i % 4, i % 2 === 0);
  const button = unit.pressed(input);
  assert.equal(button, i % 2 === 0);
  assert.equal(input.value, cell.value.input);
  const row = unit.axes[arrayBytes].subarray(i * AXIS_SIZE, (i + 1) * AXIS_SIZE);
  console.log([Number(button), ...cell.value[recordBytes].bytes, ...row].join(','));
}
"""


def run(*command, env=None):
    result = subprocess.run(command, text=True, capture_output=True, cwd=ROOT,
                            env=env, timeout=90)
    assert result.returncode == 0, result.stderr
    return result.stdout


def main():
    with TemporaryDirectory(prefix='source-bool-storage-') as directory:
        root = Path(directory)
        (root / 'unit.cpp').write_text(SOURCE, encoding='utf-8')
        (root / 'main.cpp').write_text(NATIVE, encoding='utf-8')
        executable = root / ('oracle.exe' if os.name == 'nt' else 'oracle')
        run('clang++', '-std=c++14', '-O2', root / 'main.cpp', '-o', executable)
        expected = run(executable).splitlines()
        env = os.environ.copy()
        env.pop('EDUKE32_SYSROOT', None)
        output = root / 'out'
        run(sys.executable, ROOT / 'tools/source_ast_to_js.py', '--root', root,
            '--source', 'unit.cpp', '--out-dir', output, '--require-record-layouts', env=env)
        module = output / 'unit.cpp.mjs'
        manifest = json.loads(module.with_suffix('.manifest.json').read_text())
        rows = {row['name']: row for row in manifest['definitions']}
        state = rows['state']['private_storage']
        axes = rows['axes']['object_storage']
        assert state['byte_record']['fields']['cleared']['boolean'] is True
        assert axes['abi'] == 'source-byte-record-array/1' and axes['dimensions'] == [9]
        script = root / 'fixture.mjs'
        script.write_text(BROWSER_INDEPENDENT.replace('INPUT_MODULE', json.dumps(module.as_uri()))
                          .replace('PRIVATE_CELL', json.dumps(state['binding']))
                          .replace('AXIS_SIZE', str(axes['stride'])), encoding='utf-8')
        assert run('node', script).splitlines() == expected
    print('PASS 9 native C++ and Node boolean storage states')


if __name__ == '__main__':
    main()
