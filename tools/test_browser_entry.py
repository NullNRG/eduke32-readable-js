"""Package and run a local, asset-free app_main test page against current providers."""
import argparse
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PROFILE = json.loads((ROOT / 'tools/browser_classic_profile.json').read_bytes())
MODULES = ROOT / PROFILE['boot_module_root']
BUILD = ROOT / 'work/browser-entry'
SOURCE = 'source/duke3d/src/game.cpp'
ENTRY = BUILD / (SOURCE + '.entry.mjs')
PAGE = BUILD / 'index.html'
REPORT = ROOT / 'reports/browser-entry-run.json'


EXTRA_PASSES = {'A_Spawn':'spawn', 'getzrange':'clip', 'G_ClearFIFO':'fifo'}

CALLABLES = {'G_DoConveyorInterp': 'source/duke3d/src/actors.cpp',
             'G_AnimateCamSprite': 'source/duke3d/src/sector.cpp',
             'G_DrawRooms': 'source/duke3d/src/game.cpp',
             'CONTROL_GetInput': 'source/mact/src/control.cpp',
             'Menu_Close': 'source/duke3d/src/menus.cpp',
             'G_ClearFIFO': 'source/duke3d/src/premap.cpp',
             'S_PlayLevelMusicOrNothing': 'source/duke3d/src/sounds.cpp',
             'G_CheckIfStateless': 'source/duke3d/src/premap.cpp',
             'G_CacheMapData': 'source/duke3d/src/premap.cpp',
             'G_CollectSpawnPoints': 'source/duke3d/src/premap.cpp',
             'A_InsertSprite': 'source/duke3d/src/game.cpp',
             'G_ResetAllPlayers': 'source/duke3d/src/premap.cpp',
             'G_AlignWarpElevators': 'source/duke3d/src/sector.cpp',
             'Yax_SetBunchInterpolation': SOURCE,
             'A_MoveSpriteClipdist': 'source/duke3d/src/actors.cpp',
             'A_Fall': 'source/duke3d/src/gameexec.cpp',
             'getzrange': 'source/build/src/clip.cpp',
             'A_GetClipdist': 'source/duke3d/src/actors.cpp',
             'A_GetZLimits': 'source/duke3d/src/gameexec.cpp',
             'G_SetInterpolation': 'source/duke3d/src/actors.cpp',
             'A_Spawn': SOURCE,
             'A_DeleteSprite': 'source/duke3d/src/actors.cpp',
             'A_LoadActor': 'source/duke3d/src/gameexec.cpp',
             'prelevel': 'source/duke3d/src/premap.cpp',
             'G_EnterLevel': 'source/duke3d/src/premap.cpp',
             'G_NewGame': 'source/duke3d/src/premap.cpp',
             'G_OpenDemoRead': 'source/duke3d/src/demo.cpp',
             'G_DrawBackground': 'source/duke3d/src/sbar.cpp',
             'G_DisplayLogo': 'source/duke3d/src/screens.cpp',
             'S_SoundStartup': 'source/duke3d/src/sounds.cpp',
             'S_MusicStartup': 'source/duke3d/src/sounds.cpp',
             'Menu_Init': 'source/duke3d/src/menus.cpp',
             'FX_InitCvars': 'source/audiolib/src/fx_man.cpp',
             'registerosdcommands': 'source/duke3d/src/osdcmds.cpp',
             'loaddefinitionsfile': 'source/build/src/defs.cpp',
             'Gv_Init': 'source/duke3d/src/gamevars.cpp',
             'C_Compile': 'source/duke3d/src/gamedef.cpp',
             'CONFIG_ReadSetup': 'source/duke3d/src/config.cpp',
             'dukeConsoleOnShowCallback': 'source/duke3d/src/osdfuncs.cpp'}


# The entry builds split one translation unit into multiple generated modules.
# Internal symbols are only visible to their original source-file consumers.
PRIVATE_CALLEES = {
    'Yax_SetBunchInterpolation': {'A_Spawn'},
    'G_ResetAllPlayers': {'G_EnterLevel'},
    'G_CollectSpawnPoints': {'G_EnterLevel'},
    'G_CheckIfStateless': {'G_EnterLevel'},
    'G_SE40': {'G_DrawRooms'},
}


def needs_provider(name, source, proof, missing):
    if name not in missing or name == proof.get('diagnostic_entry'):
        return False
    if name in PRIVATE_CALLEES:
        return proof['source'] == source and proof.get('diagnostic_entry') in PRIVATE_CALLEES[name]
    return proof['source'] != source or name in {'A_InsertSprite', 'G_CacheMapData', 'G_ClearFIFO', 'P_ResetPlayer', 'G_HandleMirror', 'G_DoSpriteAnimations'}


def provider_root(name):
    if name in {'S_MusicStartup','G_EnterLevel','prelevel','A_LoadActor','A_DeleteSprite','A_Spawn','G_SetInterpolation','A_GetZLimits','A_GetClipdist','A_Fall','A_MoveSpriteClipdist','Yax_SetBunchInterpolation','G_ResetAllPlayers','G_CollectSpawnPoints','A_InsertSprite','G_CacheMapData','P_ResetPlayer','G_ClearFIFO','G_CheckIfStateless','G_DrawRooms','S_PlayLevelMusicOrNothing','Menu_Close','G_AnimateCamSprite','G_DoConveyorInterp','G_HandleMirror','G_SE40','G_DoSpriteAnimations'}:
        return BUILD / name
    return BUILD / 'osd-handlers' if name == 'registerosdcommands' else BUILD


def missing_console_callbacks(source):
    # Check the generated registration arguments before spending minutes on startup.
    # This detects absent bindings only. A handler may still have unresolved callees.
    handlers = set(re.findall(r'\bOSD_Register(?:Function|Cvar)\([^;]*?,\s*(osdcmd_\w+)\s*\);', source))
    defined = set(re.findall(r'\bfunction\s+(osdcmd_\w+)\s*\(', source))
    for bindings in re.findall(r'import\s*\{([^{}]*)\}\s*from', source):
        defined.update(item.strip().split()[-1] for item in bindings.split(',') if item.strip())
    return sorted(handlers - defined)


def compile_entry(source, name):
    sys.path.insert(0, str(ROOT / 'tools'))
    from recover_browser_component import CACHE, COMMANDS, SOURCE as prepared, component_lock
    # Select same-file static callees explicitly, before the bounded search.
    filters = {'G_DoConveyorInterp': ['G_ResetConveyorInterp'],
               'CONTROL_GetInput': ['controlPollDevices','controlUpdateGameFunctions','controlUpdateFlagsFromButtons',
                    'controlUpdateFlagsFromAxes','controlUpdateButtonStates','controlUpdateMouseState','controlUpdateAxisState',
                    'controlSetFlag','controlKeyboardFunctionPressed','controlHandleClickStates','controllerDigitizeAxis','joydist'],
               'S_PlayLevelMusicOrNothing': ['S_TryPlayLevelMusic','S_SetMusicIndex','S_ContinueLevelMusic'],
               'G_ResetAllPlayers': ['P_ResetPlayer'],
               'A_MoveSpriteClipdist': ['A_SetSprite','A_MoveSprite'],
               'A_GetZLimits': ['VM_GetZRange','A_Fall'],
               'G_SetInterpolation': ['G_StopInterpolation','G_ToggleWallInterpolation','Sect_ToggleInterpolation','A_AddToDeleteQueue','A_PlayAlertSound'],
               'prelevel': ['P_PrepForNewLevel','P_ResetWeapons','P_ResetInventory',
                           'G_DeleteTempEffectors','G_SpawnAllSprites','G_SetupSpecialWalls','A_MaybeProcessEffector'],
               'G_OpenDemoRead': ['Demo_SetAllClocks'],
               'G_DisplayLogo': ['gameDisplayTitleScreen','gameDisplay3DRScreen','G_GetLogoFlags','VM_OnEventWithReturn','G_FadePalette','fadepal'],
               'S_SoundStartup': ['S_Callback', 'freeSlotReadIndex', 'freeSlotWriteIndex', 'localQueueIndex',
                                  'freeSlotPendingCnt', 'nullvoice', 'nullsound'],
               'registerosdcommands': ['osdcmd_cvar_set_game', 'osdcmd_cvar_set_multi', 'min', 'max',
                                     'r_ambientlight', 'r_ambientlightrecip', 'r_pr_defaultlights',
                                     'cl_cheatmask', 'osdcmd_cheatsinfo_stat', 'osdcmd_cheatsinfo'],
               'FX_InitCvars': ['osdcmd_cvar_set_audiolib'],
               'loaddefinitionsfile': ['faketilebuffersiz', 'xfree'],
               'Gv_Init': ['Gv_InitWeaponPointers'],
               'C_Compile': ['C_GetNextLabelName', 'C_GetNextGameArrayName', 'C_GetNextVarType',
                             'C_GetManyVarsType', 'C_GetStructureIndexes', 'C_CountCaseStatements',
                             'C_Include', 'C_SetCfgName', 'C_ParseCommand'],
               'CONFIG_ReadSetup': ['CONFIG_SetDefaults'],
               'app_main': ['G_Startup', 'G_CompileScripts', 'gameTimerHandler']}
    if name == 'registerosdcommands':
        # Select all registration targets before following their callees.
        # Alphabetical dependency queries otherwise drop late handlers.
        original = (prepared / source).read_text(encoding='utf8')
        handlers = set(re.findall(r'\bOSD_Register(?:Function|Cvar)\([^;]*?,\s*(osdcmd_\w+)\s*\);', original))
        filters[name].extend(sorted(handlers - set(filters[name]) - {'osdcmd_cvar_set'}))
    selected = ','.join([name, *filters.get(name, [])])
    queries = {'registerosdcommands': 8, 'Gv_Init': 8, 'C_Compile': 16, 'CONFIG_ReadSetup': 16, 'app_main': 6}.get(name, 1)
    # The optional DEF parser still needs scoped static storage. Keep its
    # calls explicit while compiling the loader and its private storage.
    closure = [] if name == 'loaddefinitionsfile' else ['--dependency-closure']
    with component_lock():
        if name == 'Menu_Init':
            from browser_menu_storage import upgrade
            upgrade(MODULES)
        subprocess.run([
            sys.executable, f'tools/browser_{EXTRA_PASSES[name]}_compile.py' if name in EXTRA_PASSES else 'tools/source_ast_to_js.py', '--root', prepared,
            '--compile-commands', COMMANDS, '--source', source, '--filter', selected,
            '--exact-filter', *closure, '--header-dependency-closure',
            '--enum-closure', '--require-record-layouts', '--dependency-query-limit', str(queries),
            '--project-symbols', MODULES / 'browser-combined-symbol-owners.json',
            '--import-root', MODULES, '--out-dir', provider_root(name), '--ast-cache-dir', CACHE,
            '--diagnostic-entry', name
        ], cwd=ROOT, check=True)
        if name in EXTRA_PASSES:
            path = provider_root(name) / (source + '.entry.manifest.json')
            info = json.loads(path.read_bytes())
            helper = EXTRA_PASSES[name]
            info[helper+'_lowering'] = hashlib.sha256((ROOT/f'tools/browser_{helper}_compile.py').read_bytes()).hexdigest()
            path.write_text(json.dumps(info, indent=2))


def preserve_scalar_outputs(source):
    """An identity pointer cast must preserve the original writable scalar cell."""
    return re.sub(r'\bcTypedPointer\((cScalarLValueIO\(\w+\(\), ((?:U?Int|Uint|Float|BigInt|BigUint)\d+Array)\)), \2\)',
                  r'\1', source)


def audio_settings(source):
    """Lower constant or zero-initialized driver storage from the selected Clang definitions."""
    # Browser builds exclude the ALSA driver. Omit its two desktop controls
    # from the Linux-hosted compiler's table, preserving order and extent.
    line, = [l for l in source.splitlines() if l.startswith('let __static_FX_InitCvars_cvars_audiolib =')]
    prefix, records = line.split(', [10], {}, [', 1)
    entries = records[:-3].split('), cInitByteRecord({"align": 8, "arrayAlign": 1, "fields": {"__cxx_anonymous_2":')
    separator = '), cInitByteRecord({"align": 8, "arrayAlign": 1, "fields": {"__cxx_anonymous_2":'
    if len(entries) != 10 or 'ALSA_ClientID' not in entries[1] or 'ALSA_PortID' not in entries[2]:
        raise ValueError('Unrecognized Linux-only audio settings')
    source = source.replace(line, prefix + ', [8], {}, [' + separator.join(entries[:1]+entries[3:]) + ']);')
    source = source.replace('__cxx_range_array_0.length !== 10', '__cxx_range_array_0.length !== 8')
    source = source.replace('__cxx_range_index_0 < 10;', '__cxx_range_index_0 < 8;')
    names = ['ASS_EMIDICard','AL_Stereo','AL_PostAmp','AL_AdditiveMode',
             'SF2_EffectSampleBlockSize','SDLAudioDriverName','SF2_BankFile']
    declarations = settings_storage(names, 'source/audiolib/src/')
    return source.replace('let __static_FX_InitCvars_cvars_audiolib =',
                          '\n'.join(declarations)+'\nlet __static_FX_InitCvars_cvars_audiolib =')


def settings_storage(names, owner):
    import sqlite3
    from recover_browser_component import BASE, SOURCE as prepared
    index = BASE/'reports/semantic-index.sqlite'
    db = sqlite3.connect(index.as_uri()+'?mode=ro',uri=True)
    try:
        rows = [json.loads(r[0]) for r in db.execute(
            "SELECT record FROM declarations WHERE definition=1 AND linkage='EXTERNAL' AND name IN ("
            + ','.join('?' for _ in names) + ')', names)]
    finally:
        db.close()
    declarations = []
    for name in names:
        row, = [r for r in rows if r['name']==name]
        if row['kind']!='VAR_DECL' or not row['file'].startswith(owner):
            raise ValueError(name)
        a,b = row['definition_extent']
        original = (prepared/row['file']).read_bytes()[a:b].decode().strip()
        declarations.append(f"// {row['file']}:{row['line']}")
        if re.fullmatch(r'char\s+' + name + r'\[\w+\]', original):
            if row['array_count'] != row['size_bytes'] or row['size_bytes'] <= 0:
                raise ValueError(original)
            declarations.append(f"const {name} = new Uint8Array({row['size_bytes']});")
        else:
            match = re.fullmatch(r'(int32_t|int|float)\s+' + name + r'(?:\s*=\s*(TRUE|-?\d+(?:\.\d*f?)?))?', original)
            if not match or row['size_bytes'] != 4:
                raise ValueError(original)
            value = (match[2] or '0').replace('TRUE','1').rstrip('f')
            cast = 'Math.fround' if match[1]=='float' else 'i32'
            declarations.append(f"let {name} = {cast}({value});")
    return declarations


def cache_scalar_dispatch(source):
    """Share only the immutable type-to-DataView method table across dereferences."""
    if 'const access=new Map([' not in source:
        return source
    # Keep object-specific allocation checks and DataView creation on each access.
    pattern = r'const access=(new Map\(\[\n\s*\[Uint8Array,\[.*?\]\n\s*\]\))\.get\(Type\);'
    def cache(match):
        table = match[1]
        if 'BigUint64Array' not in table or len(table) > 900:
            return match[0]
        return 'const access=(cDeref.scalarAccess ??= ' + table + ').get(Type);'
    return re.sub(pattern, cache, source, flags=re.S)


def direct_palette_reads(source):
    """Lower checked loads on Build's fixed unsigned color cache to indexed JS."""
    if 'export let colmatchresults = new Uint32Array(4096);' not in source:
        return source
    # Only rvalues. Keep the original cache rotation, lookup order and writes.
    pattern = (r'\(cDeref\(cPointerOffset\(colmatchresults, ([^,;\n]+), '
               r'Uint32Array\.BYTES_PER_ELEMENT\), Uint32Array\)\.value\)(?= (?:&|>>>))')
    source, count = re.subn(pattern, r'readColorCache(\1)', source)
    if count != 8:
        raise ValueError('Unexpected original palette cache reads')
    return source + """
function readColorCache(i) {
  if (!Number.isInteger(i) || i < 0 || i >= colmatchresults.length)
    throw new RangeError('Color lookup outside Build cache');
  return colmatchresults[i];
}
"""


def index_tile_labels(source):
    """Batch the immutable LABEL_ANY lookups at the end of C_Compile."""
    if 'export function C_Compile(fileName)' not in source:
        return source
    pattern = (r'(?m)^  (?:__source_control_\d+: )?for \((\w+) = i32\(0\); '
               r'\(\1 < 30720\); [^\n]+\{\n'
               r'    index = i32\(C_GetLabelIndex\(\1, i32\(-1\)\)\);')
    match, = re.finditer(pattern, source)
    # gamedef.cpp C_GetLabelIndex searches in declaration order, then
    # retries without the type test. Keep the first match for each pass.
    prefix = """
  const typedLabels = new Map(), fallbackLabels = new Map();
  const labelCount = __cxx_global_cell_6742302ef915e025d82bcd36().value;
  const codes = __cxx_global_cell_bb1aad227706ae6ec200fcf0().value;
  const types = __cxx_global_cell_ca786e7ce472b03dc90a2ec6().value;
  for (let j = 0; j < labelCount; ++j) {
    const code = cDeref(cPointerOffset(codes, j, 4), Int32Array).value;
    if (code < 0 || code >= 30720) continue;
    if (!fallbackLabels.has(code)) fallbackLabels.set(code, j);
    if (!typedLabels.has(code) && cDeref(cPointerOffset(types, j, 1), Uint8Array).value)
      typedLabels.set(code, j);
  }
"""
    for symbol in re.findall(r'__cxx_global_cell_\w+', prefix):
        if 'import { ' + symbol + ' }' not in source:
            raise ValueError('Missing original label storage: ' + symbol)
    loop = match[0].splitlines()[0]
    lookup = f'    index = typedLabels.get({match[1]}) ?? fallbackLabels.get({match[1]}) ?? -1;'
    return source[:match.start()] + prefix + loop + '\n' + lookup + source[match.end():]


def fold_offset_chains(source):
    """Fold intptr_t -> pointer -> intptr_t when only truth and the bits are observed.

    The original event/state break chains temporarily store a script word
    index in a pointer local. Only the rebased pointer designates storage.
    """
    if ' = cTypedPointer(cSourceAddresses.decode((cDeref(' not in source:
        return source
    lines = source.splitlines(keepends=True)
    cast = r'cTypedPointer\(cSourceAddresses\.decode\((\(cDeref\(.+?, BigInt64Array\)\.value\))\), BigInt64Array\)'
    for i, line in enumerate(lines[:-5]):
        begin = re.fullmatch(r'(\w+) = ' + cast + ';', line.strip())
        if not begin:
            continue
        local, initial = begin.groups()
        if not re.fullmatch(r'(?:\w+: )?while \(' + local + r'\) \{', lines[i+1].strip()):
            continue
        encoded = 'i64(cSourceAddresses.encode(' + local + '))'
        if not (lines[i+2].strip().startswith('(' + local + ' = cPointerOffset(')
                and lines[i+2].strip().endswith(', ' + encoded + ', BigInt64Array.BYTES_PER_ELEMENT));')
                and lines[i+5].strip() == '}'):
            continue
        step = re.fullmatch(r'\(' + local + ' = ' + cast + r'\);', lines[i+4].strip())
        if not step or step[1] != '(cDeref(' + local + ', BigInt64Array).value)':
            continue
        # Keep the raw offset in a distinct local. The original pointer
        # variable is null after the loop, also when the first index is 0.
        index = '__word_offset_' + local
        pad = line[:len(line)-len(line.lstrip())]
        lines[i] = pad + 'let ' + index + ' = ' + initial + ';\n'
        lines[i+1] = lines[i+1].replace('(' + local + ')', '(' + index + ')')
        lines[i+2] = lines[i+2].replace(encoded, index)
        lines[i+4] = pad + '  ' + index + ' = ' + step[1] + ';\n'
        lines[i+5] += pad + local + ' = null;\n'
    return ''.join(lines)


def complete_grow_array(source):
    """Restore collections.h accessors and clear on the shared LP64 GrowArray owner."""
    marker = '  const storage = owner[dataName];'
    if 'const cxxPointerSpan =' in source and 'const readGrowSlot =' not in source:
        source = source.replace(marker, marker + """
  const readGrowSlot = owner.__cxx_operator_9b870cb68c30a1d7;
  if (stride === 8 && dataName === 'data_' && sizeName === 'size_' &&
      typeof readGrowSlot === 'function' && typeof owner.capacity_ === 'bigint') {
    if (BigInt(length) > owner.capacity_) throw new RangeError('GrowArray exceeds capacity');
    // Validate the backing allocation before iteration. Read through the same
    // ABI-aware slot accessor as operator[] so freeing a pointee preserves identity.
    if (length) readGrowSlot.call(owner, length - 1);
    return {length, get(index) {
      if (!Number.isSafeInteger(index) || index < 0 || index >= length)
        throw new RangeError('GrowArray range out of bounds');
      return readGrowSlot.call(owner, index).value;
    }};
  }""", 1)
    if 'class __cxx_record_GrowArray_' not in source:
        return source
    start = source.index('class __cxx_record_GrowArray_')
    end = source.index('\n});', start)
    body = source[start:end]
    if '  clear()' in body and '  size()' in body and '  __cxx_operator_9b870cb68c30a1d7(' in body:
        return source
    if not all(field in body for field in ('this.data_ = null;', 'this.size_ = u64(0n);',
                                           'this.capacity_ = u64(0n);', '  reallocate(newcapacity)')):
        raise ValueError('Unexpected GrowArray layout')
    if '  size()' not in body:
        source = source[:end] + """
  // source/build/include/collections.h, GrowArray<T>::size
  size() { return this.size_; }""" + source[end:]
    if '  __cxx_operator_9b870cb68c30a1d7(' not in body:
        if 'cPointerElementRef(this.data_,' not in body or 'BigInt(8)' not in body:
            raise ValueError('Expected LP64 pointer elements')
        source = source[:end] + """
  // GrowArray<char *>::operator[] returns a reference to the original slot.
  __cxx_operator_9b870cb68c30a1d7(index) {
    return cPointerElementRef(this.data_, u64(index));
  }""" + source[end:]
    if '  clear()' in body:
        return source
    free, = re.findall(r'export function (xfree__header_\w+)\(ptr\)', source)
    return source[:end] + """
  // source/build/include/collections.h, GrowArray<T>::clear
  clear() {
    this.size_ = 0n;
    this.capacity_ = 0n;
    if (this.data_ !== null) {
      """ + free + """(this.data_);
      this.data_ = null;
    }
  }""" + source[end:]


def narrow_compound_bits(source):
    """Preserve low 32 bits when an installed LP64 fragment mixes int and intptr_t."""
    # For &=, |= and ^= the final narrowing commutes with each bit. Convert
    # before the JS operator. Number(bigint) alone would round large values.
    pattern = (r'(\b([iu])32\(\((__cxx_lvalue_\d+)\.value ([|&^]) )'
               r'(\(cDeref\([^;\n]+?, Big(?:Uint|Int)64Array\)\.value\))'
               r'(?=\)\)\)\)\(cDeref\(\w+, (?:Uint|Int)32Array\)\))')
    return re.sub(pattern, r'\1Number(BigInt.asIntN(32, \5))', source)


def specialize_bounds(source):
    """Cache an allocation base hint per 64 bytes, always rechecking live size."""
    # Small allocations (especially file names) are freed thousands of
    # times while sounds are cached. Delete precisely the same closed
    # interval, including one-past, without sweeping all LP64 addresses.
    sweep = 'for(const bits of byBits.keys())if(bits>=start&&bits<=end)byBits.delete(bits);'
    source = source.replace(sweep, '''if (end >= start && end - start < 256n && byBits.size > 256) {
        for (let bits = start; bits <= end; ++bits) byBits.delete(bits);
      } else {
        for (const bits of byBits.keys()) if (bits >= start && bits <= end) byBits.delete(bits);
      }''')
    marker = '  const liveBounds=(buffer,offset,width=0)=>{'
    scan = """      for(const [base,size] of native.allocations){
        if(offset>=base&&offset+width<=base+size)return {lower:base,upper:base+size};
      }"""
    if marker not in source or scan not in source:
        return source
    # Exact base matches are already checked first. Stale hints after free,
    # reuse, shrinking and heap replacement must never authorize an access.
    return source.replace(marker, '  const allocationHints = new Map();\n' + marker).replace(scan, """
      const page = Math.floor(offset / 64);
      const hint = allocationHints.get(page);
      if (hint !== undefined && offset >= hint) {
        const size = native.allocations.get(hint);
        if (size !== undefined && offset + width <= hint + size)
          return {lower:hint, upper:hint + size};
      }
      for (const [base,size] of native.allocations) {
        if (offset >= base && offset + width <= base + size) {
          allocationHints.set(page, base);
          return {lower:base, upper:base + size};
        }
      }""")


def specialize_crc(source):
    """Hoist bounds checks and typed reads for the original slicing-by-eight loop."""
    marker = "export function Bcrc32(data, length, crc) {"
    if marker not in source:
        return source
    start = source.index("  while ((length >= 8)) {", source.index(marker))
    end = source.index("  (currentChar =", start)
    loop = source[start:end]
    # Reuse the emitted polynomial/table expression verbatim apart from the
    # eight fixed row lookups. Preserve the general pointer path for arrays.
    expression, = [line for line in loop.splitlines() if line.startswith("    (crc = ")]
    expression, count = re.subn(r"\(cPointerElementRef\(crc32table, ([0-7])\)\.value\)",
                                r"crc32table[\1]", expression)
    if count != 8 or "cPointerOffset(current, 2, Uint32Array.BYTES_PER_ELEMENT)" not in loop:
        raise ValueError('Unexpected Bcrc32 slice layout')
    fast = """  if (length >= 8 && !current.array && current.buffer instanceof ArrayBuffer &&
      current.offset >= current.lower && current.offset + length <= current.upper) {
    const bytes = new DataView(current.buffer, current.offset, length);
    let offset = 0;
    while (length >= 8) {
      const one = (bytes.getUint32(offset, true) ^ crc) >>> 0;
      const two = bytes.getUint32(offset + 4, true);
  """ + expression + """
      offset += 8;
      length -= 8;
    }
    current = cPointerOffset(current, offset, 1);
  }
"""
    return source[:start] + fast + source[start:]


def package():
    sys.path.insert(0, str(ROOT / 'tools'))
    from source_ast_to_js import compiler_runtime_revision
    manifest = json.loads(ENTRY.with_suffix('.manifest.json').read_bytes())
    if manifest['compiler_runtime_input_sha256'] != compiler_runtime_revision():
        raise ValueError('Entry compiler or runtime changed. Rebuild without --reuse-entry.')
    if manifest.get('diagnostic_entry') != 'app_main' or manifest['source'] != SOURCE:
        raise ValueError('Expected an isolated original entry module')
    if hashlib.sha256(ENTRY.read_bytes()).hexdigest() != manifest['emitted_module_sha256']:
        raise ValueError('Entry module differs from compiler output')
    modules = {}
    imports = re.compile(r"""(\bfrom\s+|\bimport\s*\(?\s*)(['"])(\.{1,2}/[^'"]+)\2""")

    def include(path):
        path = path.resolve()
        if not path.is_relative_to(ROOT) or path.suffix != '.mjs':
            raise ValueError(path)
        key = 'source/' + path.relative_to(ROOT).as_posix()
        if key not in modules:
            modules[key] = None

            def relocate(match):
                return match[1] + json.dumps(include(path.parent / match[3]))

            source = complete_grow_array(path.read_text(encoding='utf-8'))
            if path.name == 'sounds.cpp.entry.mjs':
                # A filtered rebuild can emit S_Callback while importing the same
                # callback from its canonical TU. Retain the shared function identity.
                if re.search(r'^import \{ S_Callback \} from .*?/sounds\.cpp\.mjs";$', source, re.M):
                    source = re.sub(r'^export function S_Callback\(num\) \{\n.*?^\}\n',
                                    '', source, flags=re.S | re.M)
            if path.name == 'sdl_provider.mjs':
                from browser_target_abi import bridge_display_modes
                source = bridge_display_modes(source)
            if path.name == 'fx_man.cpp.entry.mjs':
                source = audio_settings(source)
            if path.name == 'osdcmds.cpp.entry.mjs':
                # Migrate the earlier filtered module's zero-initialized storage only
                # when the current compiler has not emitted those declarations.
                for symbol in ('cl_cheatmask', 'osdcmd_cheatsinfo_stat'):
                    prefix = 'export let ' + symbol + ' = '
                    if prefix in source:
                        continue
                    previous = BUILD / 'osd-expanded' / path.relative_to(provider_root('registerosdcommands'))
                    proof = json.loads(previous.with_suffix('.manifest.json').read_bytes())
                    if (proof['source'] != CALLABLES['registerosdcommands']
                            or proof['native_pointer_abi'] != manifest['native_pointer_abi']
                            or proof['compiler_runtime_input_sha256'] != manifest['compiler_runtime_input_sha256']
                            or proof['emitted_module_sha256'] != hashlib.sha256(previous.read_bytes()).hexdigest()):
                        raise ValueError('Rebuild registerosdcommands for ' + symbol)
                    row, = [r for r in proof['definitions'] if r['name'] == symbol]
                    if (row['kind'] != 'VarDecl' or row['status'] != 'source-first'
                            or row['physical_source'] != proof['source']):
                        raise ValueError(symbol)
                    declaration, = [line for line in previous.read_text(encoding='utf8').splitlines()
                                    if line.startswith(prefix)]
                    initializer = declaration[len(prefix):]
                    if initializer != '0;' and not re.fullmatch(r'cZeroAggregate\(\{.*\}, \{\}\);', initializer):
                        raise ValueError('Expected zero initialization for ' + symbol)
                    source += '\n' + declaration + '\n'
                absent = missing_console_callbacks(source)
                if absent:
                    print('Unbound console handlers:', ', '.join(absent), flush=True)
                settings = [name for name in ('r_ambientlight', 'r_pr_defaultlights')
                            if not re.search(r'\b(?:let|var|const)\s+' + name + r'\b', source)]
                if settings:
                    declarations = settings_storage(settings, 'source/duke3d/src/osdcmds.cpp')
                    source += '\n' + '\n'.join(declarations) + '\n'
                hud = MODULES / 'source/duke3d/src/sbar.cpp.mjs'
                for name, cell in [('flashing','ff2575bcc3976eb7e2a1ffa3'), ('numberpal','a32595c9de8cd1b1b91a9683'),
                                   ('numbertile','9a80e973e807bcb445a7b517'), ('shadows','1486ab6cb51e1f95d5795a47')]:
                    binding = '__cxx_global_cell_' + cell
                    pattern = r'cRef\(\(\) => althud_' + name + r', (\w+) => \{ althud_' + name + r' = \1; \}\)'
                    source, n = re.subn(pattern, binding+'()', source)
                    if n:
                        source = f'import {{ {binding} }} from "{include(hud)}";\n' + source
            source = preserve_scalar_outputs(cache_scalar_dispatch(direct_palette_reads(source)))
            source = narrow_compound_bits(specialize_bounds(specialize_crc(source)))
            modules[key] = imports.sub(relocate, index_tile_labels(fold_offset_chains(source)))
        return key

    names = {'music': include(ROOT / 'tools/browser_midi.mjs'),
             'pcm': include(ROOT / 'tools/browser_pcm.mjs'),
             'base': include(MODULES / 'source/build/src/baselayer.cpp.mjs'),
             'osd': include(MODULES / 'source/build/src/osd.cpp.mjs'),
             'platform': include(MODULES / 'source/build/src/sdlayer.cpp.mjs'),
             'entry': include(ENTRY), 'runtime': include(ROOT / 'runtime/index.mjs'),
             'logging': include(MODULES / 'browser-abi/loguru_provider.mjs'),
             'libc': include(MODULES / 'browser-abi/libc_provider.mjs'),
             'sdl': include(MODULES / 'browser-abi/sdl_provider.mjs')}
    # Include only real source bodies. Downstream missing calls still throw.
    # BGetTime is a TU-local inline from build.h. Import only the unique
    # game.cpp facade binding, never a namesake from another translation unit.
    app = next(row for row in manifest['definitions'] if row['name'] == 'app_main')
    if 'BGetTime' in app.get('unresolved_references', []):
        owner = include(MODULES / (SOURCE + '.mjs'))
        binding, = set(re.findall(r'\bBGetTime__header_[0-9a-f]+\b', modules[owner]))
        modules[names['entry']] = (f'import {{ {binding} as BGetTime }} from "{owner}";\n'
                                   + modules[names['entry']])
    pending = [(names['entry'], manifest)]
    visited = set()
    while pending:
        consumer, proof = pending.pop()
        if consumer in visited:
            continue
        visited.add(consumer)
        missing = {ref for row in proof['definitions'] if row.get('diagnostic_only')
                   for ref in row.get('unresolved_references', [])}
        if proof['source'] == CALLABLES['G_DisplayLogo']:
            from browser_logo_link import install as install_logo
            install_logo(modules, names, consumer, include, MODULES, BUILD)
        if proof.get('diagnostic_entry') == 'Menu_Init':
            menu = include(MODULES / (proof['source'] + '.mjs'))
            from browser_menu_table import install
            install(modules, names, consumer, menu, include, MODULES)
            conditions = missing.intersection({'MenuEntry_DisableOnCondition','MenuEntry_HideOnCondition'})
            if conditions:
                modules[consumer] = ('import { ' + ', '.join(sorted(conditions)) + ' } from "'
                                     + menu + '";\n' + modules[consumer])
            if 'min' in missing:
                # menus.cpp:2234 compares MAXSKILLS - 1 with int32_t default_skill.
                calls = [line for line in modules[consumer].splitlines() if re.search(r'\bmin\(',line)]
                if len(calls) != 1 or '"default_skill"' not in calls[0]:
                    raise ValueError('Unexpected menu minimum overload')
                menu_proof = json.loads((MODULES / (proof['source'] + '.manifest.json')).read_bytes())
                binding, = [r['name'] for r in menu_proof['definitions']
                            if r['name'].startswith('min__template_') and r['status']=='source-first'
                            and r['original_type']=='const int &(const int &, const int &)'
                            and r.get('cpp_reference_contract',{}).get('result')=='int']
                modules[consumer] = f'import {{ {binding} as min }} from "{menu}";\n' + modules[consumer]
            if 'Menu_AdjustForCurrentEntryAssignmentBlind' in missing:
                layout = include(ROOT / 'tools/browser_menu_layout.mjs')
                modules[consumer] += f"""
import {{ adjustSelection }} from "{layout}";
import * as menuStorage from "{menu}";
function Menu_AdjustForCurrentEntryAssignmentBlind(menu) {{
  function readRecord(ptr,type) {{
    if (!ptr?.__cPointer || ptr.array || ptr.__cRecordPointer) return cRecordObject(ptr);
    const owner = type === 'ME_SKILL' ? menuStorage.ME_SKILL[0] : menuStorage[type];
    const layout = cByteRecordStorage.get(owner);
    if (!layout) throw TypeError('No native menu layout for '+type);
    const schema = JSON.parse(layout.schema);
    const prototypes = schema.prototype ? {{[schema.prototype]:()=>Object.getPrototypeOf(owner)}} : {{}};
    return cRecordObject(cRecordPointer(ptr,schema,prototypes));
  }}
  return adjustSelection(menu,(a,i)=>cPointerElementRef(a,i).value,readRecord,7,menuStorage.g_currentMenu);
}}
"""
            if 'Menu_PopulateJoystick' in missing:
                controls = include(ROOT / 'tools/browser_menu_joystick.mjs')
                data = include(ROOT / 'runtime/source_bytes.mjs')
                globals_key = include(MODULES / 'source/duke3d/src/global.cpp.mjs')
                modules[consumer] += f"""
import * as originalMenus from "{menu}";
import * as originalBase from "{names['base']}";
import * as originalInput from "{names['platform']}";
import {{ __cxx_global_cell_f0a85e81a4cdc5b0ffa6b6ba as originalUserDefs }} from "{globals_key}";
import {{ sourceByteView as originalControlBytes }} from "{data}";
import {{ populateJoystick }} from "{controls}";
function Menu_PopulateJoystick() {{
  populateJoystick(originalMenus, originalBase.joystick, originalUserDefs().value.config,
    originalBase.joyHasButton, originalInput.joyGetName, cPointerOffset, originalControlBytes);
}}
"""
        if proof['source'].endswith('/sounds.cpp') or proof['source'].endswith('/menus.cpp'):
            for helper in sorted(missing.intersection({'xmalloc','xfree'})):
                facade = include(MODULES / (proof['source'] + '.mjs'))
                binding, = set(re.findall(r'\b' + helper + r'__header_[0-9a-f]+\b', modules[facade]))
                modules[consumer] = (f'import {{ {binding} as {helper} }} from "{facade}";\n'
                                     + modules[consumer])
        music = missing.intersection({'AL_RegisterTimbreBank','MIDI_GetDevice','MUSIC_Init',
                                      'MUSIC_SetVolume','MUSIC_GetVolume','MUSIC_Shutdown',
                                      'MUSIC_StopSong','MUSIC_PlaySong'})
        if music:
            modules[consumer] = ('import { ' + ', '.join(sorted(music)) + ' } from "'
                                 + names['music'] + '";\n' + modules[consumer])
        pcm = missing.intersection({'FX_Init','FX_ErrorString','FX_SetVolume','FX_SetCallBack',
                                    'FX_StopAllSounds','FX_Play','FX_Play3D','FX_PlayRaw','FX_Shutdown','MV_SetVolume',
                                    'MV_SetCallBack','MV_KillAllVoices'})
        if pcm:
            modules[consumer] = ('import { ' + ', '.join(sorted(pcm)) + ' } from "'
                                 + names['pcm'] + '";\n' + modules[consumer])
        if proof.get('diagnostic_entry') == 'A_Spawn' and 'A_SetSprite' in missing:
            # actors.h A_SetSprite calls both providers through A_MoveSprite.
            missing.update(('A_MoveSpriteClipdist', 'A_GetClipdist'))
        providers = {**CALLABLES, 'G_GameExit': SOURCE}
        for name, source in providers.items():
            demo_provider=name in {'G_OpenDemoRead','G_DrawBackground','G_NewGame','G_EnterLevel','prelevel'}
            if demo_provider:
                if consumer != names['entry']: continue
            elif not needs_provider(name, source, proof, missing):
                continue
            provider = provider_root(name) / (source + '.entry.mjs')
            if name in {'S_MusicStartup','Menu_Init'} and not provider.with_suffix('.manifest.json').exists():
                # Allow the offline probe to exercise earlier providers during
                # a serial incremental build. Calls remain unbound and throw.
                print('Not compiled yet:', name, flush=True)
                continue
            info = json.loads(provider.with_suffix('.manifest.json').read_bytes())
            if name in EXTRA_PASSES:
                helper = EXTRA_PASSES[name]
                if info.get(helper+'_lowering') != hashlib.sha256((ROOT/f'tools/browser_{helper}_compile.py').read_bytes()).hexdigest():
                    raise ValueError(f'Rebuild {name} after changing its lowering')
            if (info['source'] != source or info['diagnostic_entry'] != ('app_main' if name == 'G_GameExit' else name)
                    or info['compiler_runtime_input_sha256'] != manifest['compiler_runtime_input_sha256']
                    or info['emitted_module_sha256'] != hashlib.sha256(provider.read_bytes()).hexdigest()):
                raise ValueError('Stale entry provider ' + name)
            row, = [r for r in info['definitions'] if r['name'] == name]
            if (row['kind'] != 'FunctionDecl' or row['linkage'] != ('internal' if name in PRIVATE_CALLEES or name in {'G_OpenDemoRead','prelevel'} else 'external')
                    or row['physical_source'] != source
                    or not (row.get('diagnostic_only') or row['status'] == 'source-first')):
                raise ValueError('Unexpected entry provider ' + name)
            key = include(provider)
            if not demo_provider:
                modules[consumer] = f'import {{ {name} }} from "{key}";\n' + modules[consumer]
            pending.append((key, info))
    from browser_demo_link import install as install_demo
    install_demo(modules,names,include,MODULES,BUILD)
    from browser_newgame_link import install as install_newgame
    install_newgame(modules,names,include,MODULES,BUILD)
    from browser_clock_link import unify_clock_ticks
    unify_clock_ticks(modules)
    template = (ROOT / 'tools/browser_entry.html').read_text(encoding='utf-8')
    data = json.dumps([names, modules], ensure_ascii=True).replace('<', r'\u003c')
    temporary = PAGE.with_suffix('.tmp')
    temporary.write_bytes(template.replace('/*MODULE_DATA*/', data).encode())
    temporary.replace(PAGE)
    print('Built', PAGE, len(modules), 'modules', flush=True)


# V8 records calls independently of the page's own progress flags. These
# counts include calls that threw and do not attest successful returns.
WATCH = {'G_AnimateCamSprite','G_DoConveyorInterp','G_HandleMirror','G_SE40','G_DoSpriteAnimations','renderDrawRoomsQ16','renderDrawMasks','G_ResetConveyorInterp','CONTROL_GetInput','G_ClearFIFO','Menu_Close','S_PlayLevelMusicOrNothing','G_CheckIfStateless','G_ResetAllPlayers','P_ResetPlayer','A_InsertSprite','G_CollectSpawnPoints','G_CacheMapData','G_AlignWarpElevators','G_DrawRooms','P_ResetWeapons','P_ResetInventory','A_ResetVars','P_PrepForNewLevel','A_LoadActor','A_Spawn','A_DeleteSprite','G_SpawnAllSprites','engineLoadBoard','prelevel','G_DoLoadScreen','G_NewGame_EnterLevel','G_PlaybackDemo','G_OpenDemoRead','G_DrawBackground','M_DisplayMenus','Menu_Open','rotatesprite_fs', 'rotatesprite_', 'dorotatesprite', 'fadepaltile', 'G_DisplayLogo','videoNextPage','G_FadePalette','Anim_Play','playIntro','videoShowFrame','gameDisplay3DRScreen','gameDisplayTitleScreen', 'changeOriginalMenu', 'prepareMenu', 'S_SoundStartup', 'S_MusicStartup', 'Menu_Init', 'FX_Init', 'MUSIC_Init', 'AL_RegisterTimbreBank', 'videoSetGameMode', 'videoSetPalette', 'FX_InitCvars', 'CONFIG_WriteSetup', 'RTS_Init', 'loaddefinitionsfile', 'loaddefinitions_game', 'cacheAllSounds', 'enginePostInit', 'engineInit', 'G_InitDynamicNames', 'artLoadFiles', 'G_PostLoadPalette', 'registerosdcommands', 'Bcrc32', 'ScanGroups', 'ProcessGroups', 'app_main', 'engineSetupAllocator', 'OSD_Init', 'CONFIG_ReadSetup',
         'CONFIG_SetDefaults', 'CONFIG_SetDefaultKeys', 'VM_OnEvent',
         'enginePreInit', 'G_ScanGroups', 'G_LoadGroups', 'G_Startup', 'G_CompileScripts', 'C_Compile', 'Gv_Init', 'Gv_InitWeaponPointers', 'C_ParseCommand', 'C_SetScriptSize', 'G_Util_PtrToIdx2',
         'Menu_Init', 'Menu_Change', 'G_NewGame', 'G_EnterLevel',
         'G_DrawRooms', 'G_DoMoveThings', 'drawframe_do'}


def entered_functions(session, precise=True):
    scripts = session.send('Profiler.takePreciseCoverage' if precise else 'Profiler.getBestEffortCoverage')['result']
    return [{'module': script['url'], 'function': fn['functionName'],
             'calls': fn['ranges'][0]['count']}
            for script in scripts if script['url'].startswith('source/')
            for fn in script['functions']
            if fn['functionName'].split('__header_')[0] in WATCH and fn['ranges'][0]['count']]


def verify_board(grp,board):
    """Compare the actual engine outputs to the selected version-7 GRP entry."""
    import struct
    name=board['file'].lstrip('/').upper()
    with grp.open('rb') as stream:
        magic,count=struct.unpack('<12sI',stream.read(16))
        if magic!=b'KenSilverman': raise ValueError('Expected Build GRP')
        offset=16+count*16
        for _ in range(count):
            item,size=struct.unpack('<12sI',stream.read(16))
            if item.rstrip(bytes(1)).decode('ascii').upper()==name:
                stream.seek(offset)
                data=stream.read(size)
                break
            offset+=size
        else: raise ValueError('Map missing from local GRP')
    version,x,y,z,angle,sector,sectors=struct.unpack_from('<iiiiHHH',data)
    if version!=7: raise ValueError('Expected version 7 map')
    walls_at=22+sectors*40
    walls,=struct.unpack_from('<H',data,walls_at)
    sprites_at=walls_at+2+walls*32
    sprites,=struct.unpack_from('<H',data,sprites_at)
    return (len(data)==sprites_at+2+sprites*44 and board['removed']==0 and
            board['position']==[x,y,z] and board['angle']==angle and board['sector']==sector
            and board['sectors']==sectors and board['walls']==walls and board['sprites']==sprites)


def verify(grp, precise=True, no_logo=False, new_game=False, skip_precache=False):
    from playwright.sync_api import sync_playwright, TimeoutError as PlaywrightTimeout
    events = []
    result = {'gameplay_verified': False, 'html_sha256': hashlib.sha256(PAGE.read_bytes()).hexdigest(),
              'events': events, 'offline': True, 'coverage': 'precise' if precise else 'best-effort'}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('EDUKE_CHROMIUM_EXECUTABLE'))
        try:
            page = browser.new_page(offline=True)
            page.on('pageerror', lambda error: events.append(str(error)))
            def record_console(msg):
                events.append(msg.text[:1500])
                print(msg.text[:300], flush=True)

            def capture_fade(tile, url):
                import base64
                if not isinstance(tile, int) or not url.startswith('data:image/png;base64,'):
                    raise ValueError('Invalid fade capture')
                data = base64.b64decode(url.split(',', 1)[1], validate=True)
                filename = f'fade-{tile}.png'
                (BUILD / filename).write_bytes(data)
                result.setdefault('fade_frames_sha256', {})[filename] = hashlib.sha256(data).hexdigest()
                print('Captured original fade', filename, flush=True)

            def capture_precache(progress,url):
                import base64
                prefix='data:image/png;base64,'
                if not url.startswith(prefix):
                    raise ValueError('Expected a PNG from the loading canvas')
                data=base64.b64decode(url[len(prefix):],validate=True)
                (BUILD/'precache.png').write_bytes(data)
                result['first_precache_capture']=dict(progress,sha256=hashlib.sha256(data).hexdigest())
                print('Map cache frame',progress,flush=True)

            def capture_world(url):
                import base64
                prefix='data:image/png;base64,'
                if not url.startswith(prefix):
                    raise ValueError('Expected a PNG from the world canvas')
                data=base64.b64decode(url[len(prefix):],validate=True)
                (BUILD/'first-world.png').write_bytes(data)
                result['world_capture_sha256']=hashlib.sha256(data).hexdigest()
                print('Captured initial Build draw',flush=True)

            page.expose_function('captureWorld',capture_world)
            page.expose_function('capturePrecache',capture_precache)
            page.expose_function('captureFadeFrame', capture_fade)
            page.on('console', record_console)
            page.add_init_script('''window.onMenuPresented=()=>new Promise(resolve=>{
                window.resumeMenuFrame=()=>{delete window.resumeMenuFrame;resolve();};
            });''')
            page.goto(PAGE.as_uri(), timeout=120000)
            page.locator('#archive').set_input_files(grp)
            if no_logo:
                page.locator('#nologo').check()
            session = page.context.new_cdp_session(page)
            session.send('Profiler.enable')
            if precise:
                session.send('Profiler.startPreciseCoverage', {'callCount': True, 'detailed': False})
            # V8 coverage already captures invocation counts. CPU sampling
            # is optional because collecting profiles slows script startup.
            sampling = os.getenv('EDUKE_ENTRY_CPU_PROFILE') == '1'
            if sampling:
                session.send('Profiler.start')
            try:
                page.locator('#start').click(timeout=240000)
                page.wait_for_function('window.entryRun.finished || window.entryRun.menuFrames || window.entryRun.introFrame >= 24', timeout=420000)
                if page.evaluate('!window.entryRun.finished && window.entryRun.introFrame >= 24'):
                    capture = BUILD / 'intro.png'
                    page.locator('canvas').screenshot(path=capture)
                    result['intro_screenshot_sha256'] = hashlib.sha256(capture.read_bytes()).hexdigest()
                    # Preserve live progress even if a later draw blocks the renderer.
                    result['intro_checkpoint'] = page.evaluate('''() => {
                        const {animation,introFrame,pagesPresented}=window.entryRun;
                        return {animation,introFrame,pagesPresented};
                    }''')
                    print('Canvas captured', result['intro_checkpoint'], flush=True)
                # Poll through the internal fade sequence with a deadline that
                # can be extended on machines with slow software rendering.
                page.wait_for_function('window.entryRun.finished || window.entryRun.menuFrames',
                                       timeout=int(os.getenv('EDUKE_ENTRY_POST_INTRO_MS', '300000')))
                if page.evaluate('!!window.entryRun.menuFrames'):
                    def menu_capture(name):
                        page.wait_for_function('window.entryRun.finished || !!window.resumeMenuFrame',timeout=120000)
                        if page.evaluate('window.entryRun.finished'): return False
                        capture=BUILD/(name+'.png')
                        page.locator('canvas').screenshot(path=capture)
                        state=page.evaluate('window.entryRun.menu')
                        state['sha256']=hashlib.sha256(capture.read_bytes()).hexdigest()
                        result.setdefault('menu_captures',{})[name]=state
                        print(name,state,flush=True)
                        return True

                    if menu_capture('main-menu'):
                        page.keyboard.press('ArrowDown')
                        page.evaluate('window.resumeMenuFrame()')
                        if menu_capture('main-down'):
                            frames=result['menu_captures']
                            result['menu_down_verified']=(frames['main-menu']['selected']==0
                                and frames['main-down']['selected']==1
                                and frames['main-menu']['sha256']!=frames['main-down']['sha256'])
                            if new_game and result['menu_down_verified']:
                                for key,name,menu_id in [('ArrowUp','main-up',0),('Enter','episode',100),('Enter','skill',110)]:
                                    page.keyboard.press(key)
                                    page.evaluate('window.resumeMenuFrame()')
                                    if not menu_capture(name) or frames[name]['id']!=menu_id: break
                                else:
                                    result['skill_screen_verified']=True
                                    page.keyboard.press('Enter')
                                    page.evaluate('window.resumeMenuFrame()')
                                    if skip_precache:
                                        page.wait_for_function('window.entryRun.finished || window.entryRun.precache || !!window.resumeMenuFrame',timeout=180000)
                                        if page.evaluate('!!window.entryRun.precache && !window.entryRun.finished'):
                                            # Use the actual sc_Space branch in premap.cpp after a rendered cache frame.
                                            page.keyboard.down('Space')
                                            result['precache_space_requested']=True
                                            try:
                                                page.wait_for_function('window.entryRun.finished || window.entryRun.cacheReturned',timeout=180000)
                                            finally:
                                                page.keyboard.up('Space')
                                    page.wait_for_function('window.entryRun.finished || !!window.resumeMenuFrame',timeout=int(os.getenv('EDUKE_ENTRY_LEVEL_MS','180000')))
            except PlaywrightTimeout:
                result['timeout'] = True
                if not sampling:
                    return 1
                profile = session.send('Profiler.stop')['profile']
                nodes = {n['id']: n for n in profile['nodes']}
                parents = {c: n['id'] for n in nodes.values() for c in n.get('children', [])}
                stack = []
                current = (profile.get('samples') or [None])[-1]
                while current in nodes:
                    frame = nodes[current]['callFrame']
                    stack.append([frame['functionName'], frame['url'], frame['lineNumber'] + 1])
                    current = parents.get(current)
                result['sampled_stack'] = stack
                print('Startup timed out', stack[:20], flush=True)
                return 1
            if sampling:
                session.send('Profiler.stop')
            result.update(page.evaluate('window.entryRun'))
            if result.get('board'):
                result['board_verified']=verify_board(grp,result['board'])
            result['v8_entries'] = entered_functions(session, precise)
            if precise:
                session.send('Profiler.stopPreciseCoverage')
            page.screenshot(path=BUILD / 'entry.png', full_page=True)
            result['screenshot_sha256'] = hashlib.sha256((BUILD / 'entry.png').read_bytes()).hexdigest()
        finally:
            browser.close()
            text = json.dumps(result, indent=2).replace(PAGE.as_uri(), 'index.html')
            REPORT.write_bytes((text+'\n').encode())
    print(json.dumps(result, indent=2))
    entered = any(row['function'] == 'app_main' and row['module'].endswith('/browser-entry/source/duke3d/src/game.cpp.entry.mjs')
                  for row in result['v8_entries'])
    return 0 if entered and result.get('returned') and result.get('code') == 0 else 1


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--skip-precache',action='store_true',help='Hold Space during New Game after the first cache frame.')
    parser.add_argument('--new-game', action='store_true', help='Drive the real New Game, episode and skill selections.')
    parser.add_argument('--no-logo', action='store_true', help='Pass the original -nologo switch through argv.')
    parser.add_argument('--quick', action='store_true',
                        help='Leave JIT optimization enabled. V8 may omit calls from this trace.')
    reuse = parser.add_mutually_exclusive_group()
    reuse.add_argument('--reuse-entry', action='store_true')
    reuse.add_argument('--rebuild-provider', choices=CALLABLES, action='append',
                       help='Recompile only these providers, reusing the other entry modules.')
    parser.add_argument('--grp', type=Path, default=ROOT / 'input-data/DUKE3D.GRP')
    args = parser.parse_args()
    if args.rebuild_provider:
        for name in dict.fromkeys(args.rebuild_provider):
            compile_entry(CALLABLES[name], name)
    elif not args.reuse_entry:
        compile_entry(SOURCE, "app_main")
        for name, source in CALLABLES.items():
            compile_entry(source, name)
    package()
    sys.exit(verify(args.grp, precise=not args.quick, no_logo=args.no_logo, new_game=args.new_game, skip_precache=args.skip_precache))
