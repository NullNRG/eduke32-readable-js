"""Execute original CON helpers and player storage updates in Chromium."""
import argparse
import json

from verify_original_demo_snapshot_heap import ROOT, run_browser_probe


PROBE = r'''async base => {
  const {NativeRuntime} = await import('/runtime/index.mjs');
  const {sourceSizedBytes} = await import('/runtime/source_bytes.mjs');
  const runtime = new NativeRuntime({renderer:'canvas2d', memoryBytes:16<<20});
  runtime.bindSourceMemory();
  const release = (await import(base+'/browser-abi/libc_provider.mjs')).bindBrowserC(runtime);
  const releaseSDL = (await import(base+'/browser-abi/sdl_provider.mjs')).bindBrowserSDL(runtime);
  const ensure = (condition, message) => { if (!condition) throw Error(message); };
  try {
    const duke = base+'/source/duke3d/src/';
    const {boardfilename} = await import(duke+'game.cpp.mjs');
    const globals = await import(duke+'global.cpp.mjs');
    const {G_HaveUserMap, Menu_HaveUserMap, G_GetTimeDate, G_CheckForSpaceCeiling, G_CheckForSpaceFloor} =
      await import(duke+'gameexec.cpp.mjs');
    const filename = sourceSizedBytes(boardfilename, 1, runtime.heap);
    let mapCases = 0;
    for (const firstByte of [0, 88]) for (const level of [0, 7, 8]) for (const volume of [0, 1]) {
      filename[0] = firstByte;
      globals.ud.level_number = level;
      globals.ud.volume_number = volume;
      globals.ud.m_level_number = level === 0 ? 7 : 0;
      globals.ud.m_volume_number = 1-volume;
      ensure(G_HaveUserMap() === +(firstByte !== 0 && level === 7 && volume === 0), 'Game map selector');
      ensure(Menu_HaveUserMap() === +(firstByte !== 0 && level === 0 && volume === 1), 'Menu map selector');
      mapCases++;
    }

    const {P_AddKills, P_SelectNextInvItem, P_UpdateScreenPal} = await import(duke+'player.cpp.mjs');
    const player = new Uint8Array(640).fill(0xa5);
    const data = new DataView(player.buffer);
    const unchangedExcept = (before, ...offsets) =>
      ensure(player.every((value, index) => offsets.includes(index) || value === before[index]), 'Unexpected player byte write');
    data.setUint16(134, 65532, true);
    let before = player.slice();
    P_AddKills(player, 5);
    ensure(data.getUint16(134, true) === 1, 'Unsigned kill count wraparound');
    unchangedExcept(before, 134, 135);

    // Inventory storage indices and display icons are separate enums in the original inv.h.
    const order = [[9,1], [0,2], [4,4], [3,3], [7,5], [2,6], [10,7]];
    player.fill(0, 464, 486);
    for (const [index] of order) data.setInt16(464+2*index, 3, true);
    for (const [index, icon] of [...order, [null, 0]]) {
      before = player.slice();
      P_SelectNextInvItem(player);
      ensure(player[606] === icon, 'Inventory priority, expected icon '+icon);
      unchangedExcept(before, 606);
      if (index !== null) data.setInt16(464+2*index, -1, true);
    }

    const layer = await import(base+'/source/build/src/baselayer.cpp.mjs');
    const engine = await import(base+'/source/build/src/engine.cpp.mjs');
    layer.engineSetupAllocator();
    ensure(engine.enginePreInit() === 0, 'Original enginePreInit');
    const sectorBytes = sourceSizedBytes(engine.sector, 40, runtime.heap);
    const sector = new DataView(sectorBytes.buffer, sectorBytes.byteOffset, 40);
    const paletteCases = [[1, -1, 0, 0, 2, 1], [0, -1, 0, 0, 0, 1],
                          [0, 0, 200, 0, 2, 2], [0, 0, 202, 0, 2, 2],
                          [0, 0, 203, 2, 1, 2], [0, 0, 0, 0, 0, 2]];
    for (const [heat, currentSector, ceiling, lotag, palette, restore] of paletteCases) {
      player[614] = heat;
      data.setInt16(404, currentSector, true);
      sector.setInt16(16, ceiling, true);
      sector.setInt16(34, lotag, true);
      before = player.slice();
      P_UpdateScreenPal(player);
      ensure(player[636] === palette && globals.g_restorePalette === restore, 'Original palette selection');
      unchangedExcept(before, 636);
    }

    let skyCases = 0;
    for (const [test, stat, tile] of [[G_CheckForSpaceCeiling, 12, 16], [G_CheckForSpaceFloor, 14, 24]]) {
      for (const flags of [0, 1, 2, 3]) for (const palette of [0, 1]) for (const picture of [0, 80, 84]) {
        sector.setUint16(stat, flags, true);
        sector.setInt16(tile, picture, true);
        sector.setUint8(21, palette);
        sector.setUint8(29, 7); // Both original checks consult the ceiling palette.
        ensure(test(0) === +((flags & 1) !== 0 && palette === 0 && picture !== 0), 'Original space-sector predicate');
        skyCases++;
      }
    }

    let dateCases = 0;
    const originalNow = Date.now;
    try {
      for (const epoch of [1000, Date.UTC(2000, 1, 29, 20, 15, 37),
                           Date.UTC(2024, 6, 20, 0, 12, 18), 2_200_000_000_000]) {
        Date.now = () => epoch;
        const output = new Int32Array(10).fill(-31337);
        G_GetTimeDate(output.subarray(1,9));
        const d = new Date(epoch);
        const ordinal = (Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()) - Date.UTC(d.getFullYear(),0,1))/86400000;
        const expected = [-31337, d.getSeconds(), d.getMinutes(), d.getHours(), d.getDate(),
                          d.getMonth(), d.getFullYear(), d.getDay(), ordinal, -31337];
        ensure(expected.every((value,index) => output[index] === value), 'CON date output at '+epoch+': '+output);
        dateCases++;
      }
    } finally { Date.now = originalNow; }
    return {map_cases:mapCases, kill_count_wraparound:true, inventory_cases:order.length+1,
            palette_cases:paletteCases.length, space_sector_cases:skyCases, date_cases:dateCases};
  } finally {
    release();
    releaseSDL();
    runtime.close();
  }
}'''


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--report', default='reports/dec04-original-gameexec-player.json')
    args = parser.parse_args()
    result = run_browser_probe(PROBE)
    (ROOT / args.report).write_text(json.dumps(result, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(result))
