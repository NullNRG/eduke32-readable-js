"""Compare original render interpolation and conveyor state with native C++."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory

from original_probe_evidence import current_inputs, unchanged_inputs
from verify_original_demo_snapshot_heap import ROOT, run_browser_probe
from verify_original_vm_array_access import function


ACTOR_FUNCTIONS = {
    'G_DoInterpolations': 'void G_DoInterpolations(',
    'G_DoConveyorInterp': 'void G_DoConveyorInterp(',
    'G_ResetConveyorInterp': 'void G_ResetConveyorInterp(',
    'G_InterpolateLights': 'void G_InterpolateLights(',
}
RATIOS = [-65536, -1, 0, 1, 8192, 32768, 65535, 65536]
NATIVE = r'''
#include <cstdint>
#include <cstdio>
using bssize_t = intptr_t;
int g_interpolationLock, g_interpolationCnt;
int32_t* curipos[4];
int32_t oldipos[4], bakipos[4];
int16_t headspritestat[STAT_EFFECTOR + 1], nextspritestat[4];
struct { int16_t picnum, sectnum, lotag, yvel; } sprite[4];
struct { int32_t t_data[10]; struct { int32_t x; } bpos; } actor[4];
struct { uint8_t floorxpanning; } sector[4];
static int32_t mulscale16(int32_t a, int32_t b) { return int32_t((int64_t(a) * b) >> 16); }
#define UNREFERENCED_PARAMETER(x) ((void)(x))
ORIGINAL

static void print_state(const int32_t* pos) {
    printf("%d", g_interpolationLock);
    for (int i = 0; i < 4; ++i) printf(",%d,%d,%u", pos[i], bakipos[i], unsigned(sector[i].floorxpanning));
    puts("");
}

int main() {
    for (int count : {0, 1, 4})
        for (int smooth : {RATIOS}) {
            int32_t pos[] = {-20, 137, 417, -2000};
            const int32_t old[] = {2, 20, 300, -321};
            const int pan[] = {1, 254, 117, 255};
            const int velocity[] = {320, -411, 320, 320};
            g_interpolationCnt = count;
            g_interpolationLock = 0;
            headspritestat[STAT_EFFECTOR] = 0;
            for (int i = 0; i < 4; ++i) {
                curipos[i] = &pos[i];
                oldipos[i] = old[i];
                bakipos[i] = -900 - i;
                nextspritestat[i] = i == 3 ? -1 : i + 1;
                sprite[i].picnum = i == 3 ? SECTOREFFECTOR + 1 : SECTOREFFECTOR;
                sprite[i].sectnum = i;
                sprite[i].lotag = i == 0 ? SE_24_CONVEYOR : SE_34_CONVEYOR2;
                sprite[i].yvel = velocity[i];
                actor[i].t_data[4] = i == 2;
                actor[i].bpos.x = 265 * i - 140;
                sector[i].floorxpanning = pan[i];
            }
            G_DoInterpolations(smooth);
            G_DoConveyorInterp(smooth);
            G_InterpolateLights(smooth);
            print_state(pos);
            G_DoInterpolations(-smooth);
            G_RestoreInterpolations();
            print_state(pos);
            G_RestoreInterpolations();
            G_ResetConveyorInterp();
            print_state(pos);
        }
}
'''

BROWSER = r'''async base => {
  const {NativeRuntime} = await import('/runtime/index.mjs');
  const runtime = new NativeRuntime({canvas: document.createElement('canvas'), renderer: 'canvas2d', memoryBytes: 16 << 20});
  runtime.bindSourceMemory();
  const releaseC = (await import(base + '/browser-abi/libc_provider.mjs')).bindBrowserC(runtime);
  const releaseSDL = (await import(base + '/browser-abi/sdl_provider.mjs')).bindBrowserSDL(runtime);
  try {
    const duke = base + '/source/duke3d/src/';
    const build = base + '/source/build/src/';
    const actors = await import(duke + 'actors.cpp.mjs');
    const globals = await import(duke + 'global.cpp.mjs');
    const game = await import(duke + 'game.cpp.mjs');
    const names = await import(duke + 'dnames.cpp.mjs');
    const engine = await import(build + 'engine.cpp.mjs');
    const layer = await import(build + 'baselayer.cpp.mjs');
    for (const name of ACTOR_FUNCTIONS) {
      if (typeof actors[name] !== 'function') throw Error('Missing original ' + name);
    }
    const {status, conveyor, alternate, countBinding, lockBinding, restoreBinding} = CONTRACT;
    const restore = game[restoreBinding];
    const count = globals[countBinding](), lock = globals[lockBinding]();
    layer.engineSetupAllocator();
    if (engine.enginePreInit() !== 0) throw Error('Original engine preinitialization failed');
    const positions = Array.from({length: 4}, () => new Int32Array(1));
    const rows = [];
    function saveState() {
      const row = [lock.value];
      for (let i = 0; i < 4; i++) row.push(positions[i][0], globals.bakipos[i], engine.sector[i].floorxpanning);
      rows.push(row);
    }
    for (const items of [0, 1, 4]) for (const ratio of RATIOS) {
      count.value = items;
      lock.value = 0;
      engine.headspritestat[status] = 0;
      for (let i = 0; i < 4; i++) {
        const sprite = engine.sprite[i], actor = globals.actor[i];
        positions[i][0] = [-20, 137, 417, -2000][i];
        globals.curipos[i] = positions[i];
        globals.oldipos[i] = [2, 20, 300, -321][i];
        globals.bakipos[i] = -900 - i;
        engine.nextspritestat[i] = i === 3 ? -1 : i + 1;
        sprite.picnum = names.SECTOREFFECTOR + +(i === 3);
        sprite.sectnum = i;
        sprite.lotag = i === 0 ? conveyor : alternate;
        sprite.yvel = [320, -411, 320, 320][i];
        actor.t_data[4] = +(i === 2);
        actor.bpos.x = 265 * i - 140;
        engine.sector[i].floorxpanning = [1, 254, 117, 255][i];
      }
      actors.G_DoInterpolations(ratio);
      actors.G_DoConveyorInterp(ratio);
      actors.G_InterpolateLights(ratio);
      saveState();
      actors.G_DoInterpolations(-ratio);
      restore();
      saveState();
      restore();
      actors.G_ResetConveyorInterp();
      saveState();
    }
    return {rows};
  } finally {
    releaseSDL();
    releaseC();
    runtime.close();
  }
}'''


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--native-only', action='store_true')
    parser.add_argument('--geometry-only', action='store_true')
    args = parser.parse_args()
    profile = json.loads((ROOT / 'tools/browser_classic_profile.json').read_text())
    source = ROOT / profile['prepared_source_root']
    duke = source / 'source/duke3d/src'
    build = source / 'source/build/include'
    actors = (duke / 'actors.cpp').read_text(encoding='utf-8')
    status = int(re.search(r'(?m)^#define STAT_EFFECTOR\s+(\d+)', (duke / 'actors.h').read_text())[1])
    game = (duke / 'game.h').read_text()
    tile = int(re.search(r'SECTOREFFECTOR__\s*=\s*(\d+)', (duke / 'dnames.h').read_text())[1])
    conveyor = int(re.search(r'SE_24_CONVEYOR\s*=\s*(\d+)', game)[1])
    alternate = int(re.search(r'SE_34_CONVEYOR2\s*=\s*(\d+)', game)[1])
    sprites_of = re.search(r'(?m)^#define SPRITES_OF\(.*$', (build / 'build.h').read_text())[0]
    original = [sprites_of, *(function(actors, start) for start in ACTOR_FUNCTIONS.values()),
                function((duke / 'global.h').read_text(), 'EXTERN_INLINE void G_RestoreInterpolations(')
                .removeprefix('EXTERN_INLINE ')]
    declarations = '#include <initializer_list>\n'
    declarations += f'#define STAT_EFFECTOR {status}\n#define SECTOREFFECTOR {tile}\n'
    declarations += f'#define SE_24_CONVEYOR {conveyor}\n#define SE_34_CONVEYOR2 {alternate}\n'
    native = declarations + NATIVE.replace('ORIGINAL', '\n'.join(original)).replace('RATIOS', ', '.join(map(str, RATIOS)))
    selected = list(ACTOR_FUNCTIONS)
    if args.geometry_only:
        native = native.replace('G_DoConveyorInterp(smooth);', '').replace('G_ResetConveyorInterp();', '')
        selected = ['G_DoInterpolations', 'G_InterpolateLights']
    with TemporaryDirectory(prefix='original-actor-interpolation-') as temp:
        directory = Path(temp)
        unit = directory / 'oracle.cpp'
        executable = directory / ('oracle.exe' if os.name == 'nt' else 'oracle')
        unit.write_text(native, encoding='utf-8')
        subprocess.run(['clang++', '-std=c++14', '-O2', unit, '-o', executable], check=True)
        expected = [list(map(int, line.split(','))) for line in subprocess.check_output([executable], text=True).splitlines()]
    assert len(expected) == 3 * 3 * len(RATIOS)
    if args.native_only:
        print(f'PASS {len(expected)} original C++ state snapshots')
        return
    manifests = ROOT / profile['boot_module_root'] / 'source/duke3d/src'
    global_rows = json.loads((manifests / 'global.cpp.manifest.json').read_text())['definitions']
    game_rows = json.loads((manifests / 'game.cpp.manifest.json').read_text())['definitions']
    binding = {row['name']: row['global_storage']['binding'] for row in global_rows
               if row['name'] in ('g_interpolationCnt', 'g_interpolationLock')}
    restore, = (row['name'] for row in game_rows
                if row.get('source_name') == 'G_RestoreInterpolations' and row['status'] == 'source-first')
    contract = dict(status=status, conveyor=conveyor, alternate=alternate, restoreBinding=restore,
                    countBinding=binding['g_interpolationCnt'], lockBinding=binding['g_interpolationLock'])
    probe = BROWSER.replace('ACTOR_FUNCTIONS', json.dumps(selected))
    if args.geometry_only:
        probe = probe.replace('actors.G_DoConveyorInterp(ratio);', '').replace('actors.G_ResetConveyorInterp();', '')
    probe = probe.replace('CONTRACT', json.dumps(contract)).replace('RATIOS', json.dumps(RATIOS))
    inputs = current_inputs()
    actual = run_browser_probe(probe)
    if actual['rows'] != expected:
        mismatch = next((i for i, (a, b) in enumerate(zip(actual['rows'], expected)) if a != b), None)
        raise AssertionError((mismatch, actual['rows'][mismatch] if mismatch is not None else len(actual['rows']),
                              expected[mismatch] if mismatch is not None else len(expected)))
    report = {'verified': True, 'original_functions': selected, 'state_snapshots': len(expected),
              'chromium_version': actual['chromium_version'], 'native_oracle_sha256': hashlib.sha256(native.encode()).hexdigest(),
              'gameplay_verified': False, **unchanged_inputs(inputs)}
    report_name = 'dec17-original-actor-interpolation.json' if args.geometry_only else 'dec15-original-actor-interpolation.json'
    (ROOT / 'reports' / report_name).write_text(
        json.dumps(report, indent=2) + '\n', encoding='utf-8')
    print(f'PASS {len(expected)} original interpolation state snapshots in Chromium')


if __name__ == '__main__':
    main()
