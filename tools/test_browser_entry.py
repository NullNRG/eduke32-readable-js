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


CALLABLES = {'FX_InitCvars': 'source/audiolib/src/fx_man.cpp',
             'registerosdcommands': 'source/duke3d/src/osdcmds.cpp',
             'loaddefinitionsfile': 'source/build/src/defs.cpp',
             'Gv_Init': 'source/duke3d/src/gamevars.cpp',
             'C_Compile': 'source/duke3d/src/gamedef.cpp',
             'CONFIG_ReadSetup': 'source/duke3d/src/config.cpp',
             'dukeConsoleOnShowCallback': 'source/duke3d/src/osdfuncs.cpp'}


def compile_entry(source, name):
    sys.path.insert(0, str(ROOT / 'tools'))
    from recover_browser_component import CACHE, COMMANDS, SOURCE as prepared, component_lock
    # Select same-file static callees explicitly, before the bounded search.
    filters = {'FX_InitCvars': ['osdcmd_cvar_set_audiolib'],
               'loaddefinitionsfile': ['faketilebuffersiz', 'xfree'],
               'Gv_Init': ['Gv_InitWeaponPointers'],
               'C_Compile': ['C_GetNextLabelName', 'C_GetNextGameArrayName', 'C_GetNextVarType',
                             'C_GetManyVarsType', 'C_GetStructureIndexes', 'C_CountCaseStatements',
                             'C_Include', 'C_SetCfgName', 'C_ParseCommand'],
               'CONFIG_ReadSetup': ['CONFIG_SetDefaults'],
               'app_main': ['G_Startup', 'G_CompileScripts', 'gameTimerHandler']}
    selected = ','.join([name, *filters.get(name, [])])
    queries = {'registerosdcommands': 32, 'Gv_Init': 8, 'C_Compile': 16, 'CONFIG_ReadSetup': 16, 'app_main': 6}.get(name, 1)
    # The optional DEF parser still needs scoped static storage. Keep its
    # calls explicit while compiling the loader and its private storage.
    closure = [] if name == 'loaddefinitionsfile' else ['--dependency-closure']
    with component_lock():
        subprocess.run([
            sys.executable, 'tools/source_ast_to_js.py', '--root', prepared,
            '--compile-commands', COMMANDS, '--source', source, '--filter', selected,
            '--exact-filter', *closure, '--header-dependency-closure',
            '--enum-closure', '--require-record-layouts', '--dependency-query-limit', str(queries),
            '--project-symbols', MODULES / 'browser-combined-symbol-owners.json',
            '--import-root', MODULES, '--out-dir', BUILD, '--ast-cache-dir', CACHE,
            '--diagnostic-entry', name
        ], cwd=ROOT, check=True)


def preserve_scalar_outputs(source):
    """An identity pointer cast must preserve the original writable scalar cell."""
    return re.sub(r'\bcTypedPointer\((cScalarLValueIO\(\w+\(\), ((?:U?Int|Uint|Float|BigInt|BigUint)\d+Array)\)), \2\)',
                  r'\1', source)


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
    """Restore collections.h clear on the shared LP64 GrowArray owner."""
    if 'class __cxx_record_GrowArray_' not in source:
        return source
    start = source.index('class __cxx_record_GrowArray_')
    end = source.index('\n});', start)
    body = source[start:end]
    if '  clear()' in body:
        return source
    if not all(field in body for field in ('this.data_ = null;', 'this.size_ = u64(0n);',
                                           'this.capacity_ = u64(0n);', '  reallocate(newcapacity)')):
        raise ValueError('Unexpected GrowArray layout')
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
            source = preserve_scalar_outputs(cache_scalar_dispatch(direct_palette_reads(source)))
            source = narrow_compound_bits(specialize_bounds(specialize_crc(source)))
            modules[key] = imports.sub(relocate, index_tile_labels(fold_offset_chains(source)))
        return key

    names = {'base': include(MODULES / 'source/build/src/baselayer.cpp.mjs'),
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
        providers = {**CALLABLES, 'G_GameExit': SOURCE}
        for name, source in providers.items():
            if name not in missing or proof['source'] == source:
                continue
            provider = BUILD / (source + '.entry.mjs')
            info = json.loads(provider.with_suffix('.manifest.json').read_bytes())
            if (info['source'] != source or info['diagnostic_entry'] != ('app_main' if source == SOURCE else name)
                    or info['compiler_runtime_input_sha256'] != manifest['compiler_runtime_input_sha256']
                    or info['emitted_module_sha256'] != hashlib.sha256(provider.read_bytes()).hexdigest()):
                raise ValueError('Stale entry provider ' + name)
            row, = [r for r in info['definitions'] if r['name'] == name]
            if (row['kind'] != 'FunctionDecl' or row['linkage'] != 'external'
                    or row['physical_source'] != source
                    or not (row.get('diagnostic_only') or row['status'] == 'source-first')):
                raise ValueError('Unexpected entry provider ' + name)
            key = include(provider)
            modules[consumer] = f'import {{ {name} }} from "{key}";\n' + modules[consumer]
            pending.append((key, info))
    template = (ROOT / 'tools/browser_entry.html').read_text(encoding='utf-8')
    data = json.dumps([names, modules], ensure_ascii=True).replace('<', r'\u003c')
    temporary = PAGE.with_suffix('.tmp')
    temporary.write_bytes(template.replace('/*MODULE_DATA*/', data).encode())
    temporary.replace(PAGE)
    print('Built', PAGE, len(modules), 'modules', flush=True)


# V8 records calls independently of the page's own progress flags. These
# counts include calls that threw and do not attest successful returns.
WATCH = {'FX_InitCvars', 'CONFIG_WriteSetup', 'RTS_Init', 'loaddefinitionsfile', 'loaddefinitions_game', 'cacheAllSounds', 'enginePostInit', 'engineInit', 'G_InitDynamicNames', 'artLoadFiles', 'G_PostLoadPalette', 'registerosdcommands', 'Bcrc32', 'ScanGroups', 'ProcessGroups', 'app_main', 'engineSetupAllocator', 'OSD_Init', 'CONFIG_ReadSetup',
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


def verify(grp, precise=True):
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

            page.on('console', record_console)
            page.goto(PAGE.as_uri(), timeout=120000)
            page.locator('#archive').set_input_files(grp)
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
                page.wait_for_function('window.entryRun.finished', timeout=240000)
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
    entered = any(row['function'] == 'app_main' and row['module'].endswith('/game.cpp.entry.mjs')
                  for row in result['v8_entries'])
    return 0 if entered and result.get('returned') and result.get('code') == 0 else 1


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--quick', action='store_true',
                        help='Leave JIT optimization enabled. V8 may omit calls from this trace.')
    parser.add_argument('--reuse-entry', action='store_true')
    parser.add_argument('--grp', type=Path, default=ROOT / 'input-data/DUKE3D.GRP')
    args = parser.parse_args()
    if not args.reuse_entry:
        compile_entry(SOURCE, "app_main")
        for name, source in CALLABLES.items():
            compile_entry(source, name)
    package()
    sys.exit(verify(args.grp, precise=not args.quick))
