"""Verify the original sprite entry against the installed indexed framebuffer."""
import argparse
import json
import re

from original_probe_evidence import current_inputs, unchanged_inputs
from verify_original_demo_snapshot_heap import PROFILE, ROOT, run_browser_probe


CHECK = r'''
      if (typeof engine.rotatesprite_ !== 'function')
        throw Error('Missing original rotatesprite_ export');
      const surfacePixels = () => sourceSizedBytes(surfaceOwner.softsurface_getBuffer(),
                                                    engine.xdim * engine.ydim, runtime.heap);
      const before = surfacePixels().slice();
      const clip = [120, 80, 280, 200], tile = SPRITE_TILE;
      if (engine.tilesiz[tile].x <= 0 || engine.tilesiz[tile].y <= 0)
        throw Error('The original font tile did not load');
      const draw = (spriteTile, angle, alpha) => engine.rotatesprite_(
        180 << 16, 140 << 16, 3 << 16, angle, spriteTile, 0, 0,
        8 | 4096, alpha, 0, ...clip);

      const changed = baseline => {
        let count = 0;
        const current = surfacePixels();
        for (let at = 0; at < current.length; at++) {
          if (current[at] === baseline[at]) continue;
          const x = at % engine.xdim, y = Math.floor(at / engine.xdim);
          if (x < clip[0] || y < clip[1] || x > clip[2] || y > clip[3])
            throw Error('Original sprite draw escaped its clipping rectangle');
          count++;
        }
        return count;
      };
      const hudId = engine[HUD_BINDING](), previousId = hudId.value;
      const smoothRatio = engine[RATIO_BINDING](), previousRatio = smoothRatio.value;
      const clock = engine.totalclock;
      const originalClock = [clock.wholeTicks, clock.ticksS32];
      let upright, angled;
      try {
        hudId.value = 17;
        smoothRatio.value = 65536;
        clock.set(1, 0);
        await enter('original rotatesprite_ rejected tile', () => draw(-1, 0, 0));
        await enter('original rotatesprite_ transparent sprite', () => draw(tile, 0, 255));
        if (changed(before)) throw Error('Invisible original sprite touched the framebuffer');
        await enter('original rotatesprite_ upright font tile', () => draw(tile, 0, 0));
        upright = changed(before);
        if (upright <= 0) throw Error('Original upright sprite produced no indexed pixels');
        const after = surfacePixels().slice();
        clock.set(2, 0);
        await enter('original rotatesprite_ angled font tile', () => draw(tile, 128, 0));
        angled = changed(after);
        if (angled <= 0) throw Error('Original angled sprite produced no changed indexed pixels');
        await enter('original videoShowFrame rotated sprite', () => videoPlatform.videoShowFrame(0));
      } finally {
        hudId.value = previousId;
        smoothRatio.value = previousRatio;
        [clock.wholeTicks, clock.ticksS32] = originalClock;
      }
      engineInitialization.original_rotated_sprite = {
        executed: true, clipped: true, invisible_calls: 2, upright_pixels: upright, angled_pixels: angled
      };
'''


CONSOLE_CHECK = r'''
      const dukeConsole = await import(base + '/source/duke3d/src/osdfuncs.cpp.mjs');
      const difference = baseline => surfacePixels().reduce(
        (count, value, index) => count + Number(value !== baseline[index]), 0);
      let character, string, cursor;
      try {
        clock.set(2, 0);
        const cleanText = surfacePixels().slice();
        await enter('original dukeConsolePrintChar space', () => dukeConsole.dukeConsolePrintChar(5, 5, 32, 0, 0));
        if (difference(cleanText)) throw Error('Original console space drew indexed pixels');
        await enter('original dukeConsolePrintChar', () => dukeConsole.dukeConsolePrintChar(5, 5, 65, 0, 0));
        character = difference(cleanText);
        const afterCharacter = surfacePixels().slice();
        const label = new TextEncoder().encode('AB\0');
        await enter('original dukeConsolePrintString', () => dukeConsole.dukeConsolePrintString(5, 7, label, 2, 0, 0));
        string = difference(afterCharacter);
        const afterString = surfacePixels().slice();
        await enter('original dukeConsolePrintCursor hidden', () => dukeConsole.dukeConsolePrintCursor(8, 9, 1, 2 - 64));
        if (difference(afterString)) throw Error('Original console hidden cursor drew indexed pixels');
        await enter('original dukeConsolePrintCursor', () => dukeConsole.dukeConsolePrintCursor(8, 9, 1, 2));
        cursor = difference(afterString);
        await enter('original videoShowFrame console text', () => videoPlatform.videoShowFrame(0));
      } finally {
        [clock.wholeTicks, clock.ticksS32] = originalClock;
      }
      if (!(character > 0 && string > 0 && cursor > 0)) {
        throw Error('Original console drawing did not change indexed pixels: ' + [character, string, cursor]);
      }
      engineInitialization.original_console_frame = {
        executed: true, character_pixels: character, string_pixels: string, cursor_pixels: cursor
      };
'''


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--console', action='store_true', help='Also check original Duke console callbacks')
    args = parser.parse_args()
    source = ROOT / PROFILE['prepared_source_root']
    names = (source / 'source/duke3d/src/names.h').read_text(encoding='utf-8')
    tile = int(re.search(r'^#define STARTALPHANUM (\d+)\b', names, re.M).group(1))
    owner = ROOT / PROFILE['boot_module_root'] / 'source/build/src/engine.cpp.manifest.json'
    declarations = json.loads(owner.read_text(encoding='utf-8'))['definitions']
    bindings = {row['name']: row['global_storage']['binding'] for row in declarations
                if row['name'] in {'guniqhudid', 'rotatespritesmoothratio'} and row['status'] == 'source-first'}
    runner = (ROOT / 'engine-level-runner.mjs').read_text(encoding='utf-8')
    expression = runner.partition('export default ')[2].strip().removesuffix(';')
    marker = "      const canvas=document.querySelector('canvas'),rgba="
    if expression.count(marker) != 1:
        raise RuntimeError('Original engine launcher changed its framebuffer observation point')
    check = (CHECK.replace('SPRITE_TILE', str(tile))
             .replace('HUD_BINDING', json.dumps(bindings['guniqhudid']))
             .replace('RATIO_BINDING', json.dumps(bindings['rotatespritesmoothratio'])))
    if args.console:
        check += CONSOLE_CHECK
    expression = expression.replace(marker, check + marker)
    probe = """async base => {
      document.body.innerHTML = '<canvas width="640" height="480"></canvas>';
      const archive = await fetch(new URL('/input-data/DUKE3D.GRP', base));
      if (!archive.ok) throw Error('Local DUKE3D.GRP is required');
      const run = RUNNER;
      const result = await run({base, archiveBytes:await archive.arrayBuffer(), mapName:'E1L1.MAP'});
      if (!result.component_passed) {
        throw Error(result.stack || result.error);
      }
      const sprite = result.engine_initialization.original_rotated_sprite;
      const trace = result.trace.filter(item =>
        item.name.startsWith('original rotatesprite_') || item.name.startsWith('original dukeConsole'));
      return {sprite, console:result.engine_initialization.original_console_frame ?? null, trace};
    }""".replace('RUNNER', expression)
    inputs = current_inputs()
    result = run_browser_probe(probe)
    result['source_inputs'] = unchanged_inputs(inputs)
    report_name = ('dec16-original-console-sprite-frame.json' if args.console
                   else 'dec16-original-rotated-sprite-frame.json')
    report = ROOT / 'reports' / report_name
    report.write_text(json.dumps(result, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({'sprite': result['sprite'], 'console': result['console']}))


if __name__ == '__main__':
    main()
