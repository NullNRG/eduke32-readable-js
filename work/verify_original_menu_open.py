"""Check original menu input and live menu storage in Chromium."""
import argparse
import json

from verify_original_demo_snapshot_heap import ROOT, run_browser_probe


PROBE = r'''async base => {
  const {NativeRuntime} = await import('/runtime/index.mjs');
  const {sourceAddressSpace} = await import('/tools/source_address_runtime.mjs');
  const {sourceSizedBytes} = await import('/runtime/source_bytes.mjs');
  const runtime = new NativeRuntime({renderer:'canvas2d',memoryBytes:16<<20});
  runtime.bindSourceMemory();
  const releaseC = (await import(base+'/browser-abi/libc_provider.mjs')).bindBrowserC(runtime);
  const releaseSDL = (await import(base+'/browser-abi/sdl_provider.mjs')).bindBrowserSDL(runtime);
  const check = (value,message) => {if (!value) throw Error(message);};
  try {
    const layer = await import(base+'/source/build/src/baselayer.cpp.mjs');
    const engine = await import(base+'/source/build/src/engine.cpp.mjs');
    const duke = base+'/source/duke3d/src/';
    const {g_player} = await import(duke+'global.cpp.mjs');
    const menus = await import(duke+'menus.cpp.mjs');
    layer.engineSetupAllocator();
    check(engine.enginePreInit()===0,'Original engine pre-initialization');
    const slots = menus.MEOSN_NetLevels;
    check(slots.length===7 && slots.every(row=>row.length===64),'Original menu array dimensions');
    const bytes=sourceSizedBytes(slots,7*64*8,runtime.heap);
    check(bytes.every(byte=>byte===0),'Original menu pointer array was not zero initialized');
    const marker = Uint8Array.of(65,0);
    slots[1][5] = marker;
    const view = new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
    check(view.getBigUint64((64+5)*8,true)===sourceAddressSpace.encode(marker),'Original menu row did not share its pointer slot');
    slots[1][5] = null;
    const player = new Uint8Array(640).fill(0xa5);
    const slot = g_player.resolve();
    new DataView(slot.buffer).setBigUint64(slot.offset,sourceAddressSpace.encode(player),true);
    for (const mode of [0,4,12,0xff]) {
      player[598] = mode;
      const expected = player.slice();
      expected[598] |= 1;
      layer.keySetState(30,1);
      check(layer.keyGetState(30)===1,'Original test key was not pressed');
      menus.Menu_Open(0);
      check(expected.every((value,index)=>value===player[index]),'Original menu flags or player storage changed unexpectedly');
      check(layer.keyGetState(30)===0,'Original menu did not clear the pressed key');
    }
    const hash = await import(base+'/source/build/src/hash.cpp.mjs');
    const script = await import(duke+'gamedef.cpp.mjs');
    const variables = await import(duke+'gamevars.cpp.mjs');
    hash.hash_init(script.h_gamevars);
    const logoFlags = menus.G_GetLogoFlags__header_90cc3c201591;
    check(logoFlags()===255,'Original menu logo flags default');
    variables.Gv_NewVar(Uint8Array.from([...new TextEncoder().encode('LOGO_FLAGS'),0]),19n,0);
    check(logoFlags()===19,'Original menu logo flags did not read the CON variable');
    variables.Gv_Clear();
    const recordArrays = [];
    if (VERIFY_LINK_RECORDS) {
      for (const [name, indices] of [
        ['MEO_NEWGAMECUSTOM', [3]],
        ['MEO_NEWGAMECUSTOMSUB', [2,4]],
        ['MEO_NEWGAMECUSTOML3', [1,3,5]],
      ]) {
        const storage = menus[name];
        const byteCount = 7 ** indices.length * 8;
        const span = sourceSizedBytes(storage,byteCount,runtime.heap);
        check(span.every(byte => byte===0),name+' original static zero initialization');
        let element = storage;
        let offset = 0;
        for (const index of indices) {
          check(element.length===7,name+' original array extent');
          element = element[index];
          offset = offset * 7 + index;
        }
        element.linkID = -123456;
        element.animation = 0xfedcba98;
        const expected = new Uint8Array(byteCount);
        const expectedView = new DataView(expected.buffer);
        expectedView.setInt32(offset*8,-123456,true);
        expectedView.setUint32(offset*8+4,0xfedcba98,true);
        check(expected.every((byte,index) => byte===span[index]),name+' original field offsets and row alias');
        check(element.linkID===-123456 && element.animation===0xfedcba98,name+' original field signedness');
        recordArrays.push({name, rank:indices.length, byteCount});
      }
    }
    const privateAddresses = [];
    let keyboardPointerSlots = 0;
    if (VERIFY_LINK_ADDRESSES) {
      const privateCell = async name => {
        const input = new TextEncoder().encode('source/duke3d/src/menus.cpp\0'+name);
        const digest = new Uint8Array(await crypto.subtle.digest('SHA-256',input));
        const suffix = Array.from(digest.slice(0,12), byte => byte.toString(16).padStart(2,'0')).join('');
        return menus['__cxx_private_cell_'+suffix];
      };
      for (const [name, originalId, animation] of [
        ['MEO_NULL', -2147483648,0], ['MEO_ENTERCHEAT', 801,0],
        ['MEO_CHEAT_WARP', 802,0], ['MEO_CHEAT_SKILL', 803,0],
        ['MEO_EPISODE',110,2], ['MEO_EPISODE_USERMAP',101,2], ['MEO_EPISODE_SHAREWARE',20000,2],
      ]) {
        const binding = await privateCell(name);
        const cell = binding(), record = menus[name];
        check(cell===binding() && cell.value===record,name+' has a distinct private-storage object');
        const source = sourceSizedBytes(record,8,runtime.heap), view = new DataView(source.buffer,source.byteOffset,8);
        check(view.getInt32(0,true)===originalId && view.getUint32(4,true)===animation,name+' static fields');
        cell.value.linkID=998;
        check(view.getInt32(0,true)===998 && record.linkID===998,name+' address write-through');
        cell.value.linkID=originalId;
        privateAddresses.push({name, originalId, animation});
      }
      const keyboard = menus.MEO_KEYBOARDSETUPFUNCS_TEMPLATE;
      const keyboardCell = (await privateCell('MEO_KEYBOARDSETUPFUNCS_TEMPLATE'))();
      check(keyboardCell.value===keyboard,'Original keyboard template address');
      check(sourceAddressSpace.encode(keyboard.key)===sourceAddressSpace.encode(menus.MEOSN_Keys),'Original keyboard name table alias');
      check(sourceAddressSpace.encode(keyboard.font)===sourceAddressSpace.encode(menus.MF_Minifont),'Original keyboard font alias');
      const storage = sourceSizedBytes(keyboard,56,runtime.heap);
      const keyboardBytes = new DataView(storage.buffer,storage.byteOffset,storage.byteLength);
      check(keyboardBytes.getBigUint64(32,true)===256n && keyboardBytes.getInt32(40,true)===(54<<16)
            && keyboardBytes.getInt32(48,true)===-1,'Original keyboard template initial values');
      for (let slot=0;slot<2;slot++) {
        check(keyboardBytes.getBigUint64(slot*8,true)===0n,'Original keyboard pointer starts empty');
        const marker=Uint8Array.of(65+slot,0);
        keyboardCell.value.column[slot]=marker;
        check(keyboardBytes.getBigUint64(slot*8,true)===sourceAddressSpace.encode(marker),'Original keyboard pointer write-through');
        keyboardCell.value.column[slot]=null;
        keyboardPointerSlots++;
      }
    }
    let cheatEntries = 0;
    let cheatLayoutCalls = 0;
    if (VERIFY_CHEAT_ENTRIES) {
      const {CheatDescriptions} = await import(duke+'cheats.cpp.mjs');
      const labelRows = [7,0,1,21,8,22,23,12,4,17,6,20,2,10,13,9,11,16,19,3,24];
      check(menus.ME_CheatCodes.length===labelRows.length,'Original cheat menu extent');
      check(menus.MEL_CHEATS.length===labelRows.length+1,'Original cheat menu pointer extent');
      const address = value => sourceAddressSpace.encode(value);
      for (const [index, row] of labelRows.entries()) {
        const entry = menus.ME_CheatCodes[index];
        const link = index===12 ? menus.MEO_CHEAT_WARP : index===13 ? menus.MEO_CHEAT_SKILL : menus.MEO_NULL;
        check(address(entry.name)===address(CheatDescriptions[row]),'Original cheat label alias '+index);
        check(address(entry.entry)===address(link),'Original cheat link alias '+index);
        check(typeof entry.getMarginBottom==='function','Original cheat entry prototype '+index);
        check(address(menus.MEL_CHEATS[index+1])===0n,'Original cheat list zero initialization '+index);
        cheatEntries++;
      }
      check(address(menus.MEL_CHEATS[0])===address(menus.ME_ENTERCHEAT),'Original cheat menu first entry');
      check(address(menus.ME_ENTERCHEAT.entry)===address(menus.MEO_ENTERCHEAT),'Original enter-cheat link');
      const scaled = (value,zoom) => Number(BigInt.asIntN(32,BigInt(value)*BigInt(zoom)>>16n));
      const format = menus.MEF_Cheats, font = menus.MF_Bluefont;
      const initial = [format.marginBottom,format.indent,font.zoom];
      try {
        for (const [margin,indent,zoom] of [initial, [933,-110,98765], [-711,202,40960]]) {
          format.marginBottom=margin;
          format.indent=indent;
          font.zoom=zoom;
          for (const entry of menus.ME_CheatCodes) {
            check(entry.getMarginBottom()===scaled(margin,zoom),'Original cheat entry margin');
            check(entry.getIndent()===scaled(indent,zoom),'Original cheat entry indent');
            cheatLayoutCalls+=2;
          }
        }
      } finally {
        [format.marginBottom,format.indent,font.zoom]=initial;
      }
    }
    const initializationTables = [];
    if (VERIFY_INITIALIZATION_TABLES) {
      for (const [entry,link] of [
        ['ME_EPISODE_TEMPLATE','MEO_EPISODE'],
        ['ME_EPISODE_USERMAP','MEO_EPISODE_USERMAP'],
        ['ME_KEYBOARDSETUPFUNCS_TEMPLATE','MEO_KEYBOARDSETUPFUNCS_TEMPLATE'],
        ['ME_MACROS_TEMPLATE','MEO_MACROS_TEMPLATE'],
      ]) {
        check(sourceAddressSpace.encode(menus[entry].entry)===sourceAddressSpace.encode(menus[link]),entry+' original template address');
      }
      for (const [name,length] of [['ME_EPISODE',7],['ME_KEYBOARDSETUPFUNCS',63],['ME_MACROS',10]]) {
        const rows=menus[name];
        check(rows.length===length,name+' original table extent');
        const bytes=sourceSizedBytes(rows,length*48,runtime.heap);
        check(bytes.every(byte=>byte===0),name+' original static zero initialization');
        const index=length-1;
        rows[index].flags=33;
        const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
        check(view.getInt32(index*48+36,true)===33 && view.getInt32(36,true)===0,name+' original record stride');
        rows[index].flags=0;
        initializationTables.push({name,length,stride:48});
      }
    }
    const expandedTables = [];
    const macroMenuLinks = [];
    if (VERIFY_EXPANDED_TABLES) {
      const tables = [
        ['ME_SKILL',[7]], ['ME_MOUSESETUPBTNS',[12]], ['ME_JOYSTICKBTNS',[36]],
        ['ME_JOYSTICKAXES',[9]], ['ME_NEWGAMECUSTOMENTRIES',[7]],
        ['ME_NEWGAMECUSTOMSUBENTRIES',[7,7]], ['ME_NEWGAMECUSTOML3ENTRIES',[7,7,7]],
      ];
      for (const [name,dimensions] of tables) {
        const rows=menus[name], count=dimensions.reduce((a,b)=>a*b,1);
        const bytes=sourceSizedBytes(rows,count*48,runtime.heap);
        const last=dimensions.reduce((entry,length)=>{
          check(entry.length===length,name+' original dimension');
          return entry[length-1];
        },rows);
        check(bytes.every(byte=>byte===0),name+' original static zero initialization');
        last.flags=43;
        const view=new DataView(bytes.buffer,bytes.byteOffset,bytes.length);
        check(view.getInt32((count-1)*48+36,true)===43 && view.getInt32(36,true)===0,
              name+' original contiguous nested record stride');
        last.flags=0;
        expandedTables.push({name,dimensions,stride:48,count});
      }
      for (const value of [2,4,6,8,12,16]) {
        const name='MEO_Space'+value, record=menus[name];
        check(record.height===(value<<16),name+' original fixed point height');
        if (value<=8) check(sourceAddressSpace.encode(menus['ME_Space'+value+'_Redfont'].entry)
          ===sourceAddressSpace.encode(record),name+' original spacer pointer');
        macroMenuLinks.push({name,height:record.height});
      }
      for (const [name,linkID] of [['MAIN_NEWGAME',100],['MAIN_HELP',400],['MAIN_CREDITS',990]]) {
        const record=menus['MEO_'+name];
        check(record.linkID===linkID,name+' original menu link');
        if (name!=='MAIN_NEWGAME')
          check(sourceAddressSpace.encode(menus['ME_'+name].entry)===sourceAddressSpace.encode(record),
                name+' original entry link pointer');
        macroMenuLinks.push({name,linkID:record.linkID});
      }
    }
    return {original_menu_open_executed:true,player_mode_cases:4,pressed_key_cleared:true,
            original_level_array_dimensions:[7,64],shared_level_pointer_slot_verified:true,
            original_logo_flags_cases:[255,19],
            ...(VERIFY_LINK_RECORDS && {original_menu_link_records:recordArrays}),
            ...(VERIFY_LINK_ADDRESSES && {original_menu_private_addresses:privateAddresses,
                                        original_keyboard_pointer_slots:keyboardPointerSlots}),
            ...(VERIFY_CHEAT_ENTRIES && {original_cheat_entries_verified:cheatEntries,cheat_layout_calls:cheatLayoutCalls}),
            ...(VERIFY_INITIALIZATION_TABLES && {original_menu_initialization_tables:initializationTables}),
            ...(VERIFY_EXPANDED_TABLES && {original_expanded_menu_tables:expandedTables,
                                           original_macro_menu_links:macroMenuLinks})};
  } finally {
    releaseC();
    releaseSDL();
    runtime.close();
  }
}'''


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--link-records', action='store_true')
    parser.add_argument('--link-addresses', action='store_true')
    parser.add_argument('--cheat-entries', action='store_true')
    parser.add_argument('--initialization-tables', action='store_true')
    parser.add_argument('--expanded-tables', action='store_true')
    args = parser.parse_args()
    result = run_browser_probe(PROBE.replace('VERIFY_LINK_RECORDS', json.dumps(args.link_records))
                               .replace('VERIFY_LINK_ADDRESSES', json.dumps(args.link_addresses))
                               .replace('VERIFY_CHEAT_ENTRIES', json.dumps(args.cheat_entries))
                               .replace('VERIFY_INITIALIZATION_TABLES', json.dumps(args.initialization_tables))
                               .replace('VERIFY_EXPANDED_TABLES', json.dumps(args.expanded_tables)))
    name = ('dec22-original-expanded-menu-tables' if args.expanded_tables else
            'dec13-original-menu-initialization-tables' if args.initialization_tables else
            'dec13-original-cheat-menu-entries' if args.cheat_entries else
            'dec13-original-menu-private-addresses' if args.link_addresses else
            'dec07-original-menu-link-storage' if args.link_records else 'dec07-original-menu-input-logo')
    (ROOT / 'reports' / f'{name}.json').write_text(json.dumps(result,indent=2)+'\n',encoding='utf-8')
    print(json.dumps(result))
