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


CALLABLES = {'dukeConsoleOnShowCallback': 'source/duke3d/src/osdfuncs.cpp'}


def compile_entry(source, name):
    sys.path.insert(0, str(ROOT / 'tools'))
    from recover_browser_component import CACHE, COMMANDS, SOURCE as prepared, component_lock
    with component_lock():
        subprocess.run([
            sys.executable, 'tools/source_ast_to_js.py', '--root', prepared,
            '--compile-commands', COMMANDS, '--source', source, '--filter', name,
            '--exact-filter', '--dependency-closure', '--header-dependency-closure',
            '--enum-closure', '--require-record-layouts', '--dependency-query-limit', '1',
            '--project-symbols', MODULES / 'browser-combined-symbol-owners.json',
            '--import-root', MODULES, '--out-dir', BUILD, '--ast-cache-dir', CACHE,
            '--diagnostic-entry', name
        ], cwd=ROOT, check=True)


def package():
    manifest = json.loads(ENTRY.with_suffix('.manifest.json').read_bytes())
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

            modules[key] = imports.sub(relocate, path.read_text(encoding='utf-8'))
        return key

    names = {'base': include(MODULES / 'source/build/src/baselayer.cpp.mjs'),
             'osd': include(MODULES / 'source/build/src/osd.cpp.mjs'),
             'platform': include(MODULES / 'source/build/src/sdlayer.cpp.mjs'),
             'entry': include(ENTRY), 'runtime': include(ROOT / 'runtime/index.mjs'),
             'libc': include(MODULES / 'browser-abi/libc_provider.mjs'),
             'sdl': include(MODULES / 'browser-abi/sdl_provider.mjs')}
    # Include only real source bodies. Downstream missing calls still throw.
    entry_row = next(row for row in manifest['definitions'] if row['name'] == 'app_main')
    for name, source in CALLABLES.items():
        if name not in entry_row.get('unresolved_references', []):
            continue
        provider = BUILD / (source + '.entry.mjs')
        proof = json.loads(provider.with_suffix('.manifest.json').read_bytes())
        if (proof['source'] != source or proof['diagnostic_entry'] != name
                or proof['compiler_runtime_input_sha256'] != manifest['compiler_runtime_input_sha256']
                or proof['emitted_module_sha256'] != hashlib.sha256(provider.read_bytes()).hexdigest()):
            raise ValueError('Stale entry provider ' + name)
        row, = [r for r in proof['definitions'] if r['name'] == name]
        if row['kind'] != 'FunctionDecl' or row['linkage'] != 'external' or row['physical_source'] != source:
            raise ValueError('Unexpected entry provider ' + name)
        modules[names['entry']] = f'import {{ {name} }} from "{include(provider)}";\n' + modules[names['entry']]
    template = (ROOT / 'tools/browser_entry.html').read_text(encoding='utf-8')
    data = json.dumps([names, modules], ensure_ascii=True).replace('<', r'\u003c')
    temporary = PAGE.with_suffix('.tmp')
    temporary.write_bytes(template.replace('/*MODULE_DATA*/', data).encode())
    temporary.replace(PAGE)
    print('Built', PAGE, len(modules), 'modules', flush=True)


def verify(grp):
    from playwright.sync_api import sync_playwright
    events = []
    result = {'gameplay_verified': False, 'html_sha256': hashlib.sha256(PAGE.read_bytes()).hexdigest(),
              'events': events, 'offline': True}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('EDUKE_CHROMIUM_EXECUTABLE'))
        try:
            page = browser.new_page(offline=True)
            page.on('pageerror', lambda error: events.append(str(error)))
            page.on('console', lambda msg: events.append(msg.text[:1500]))
            page.goto(PAGE.as_uri(), timeout=120000)
            page.locator('#archive').set_input_files(grp)
            page.locator('#start').click()
            page.wait_for_function('window.entryRun.finished', timeout=90000)
            result.update(page.evaluate('window.entryRun'))
            page.screenshot(path=BUILD / 'entry.png')
        finally:
            browser.close()
            text = json.dumps(result, indent=2).replace(PAGE.as_uri(), 'index.html')
            REPORT.write_bytes((text+'\n').encode())
    print(json.dumps(result, indent=2))
    return 0 if result.get('returned') and result.get('code') == 0 else 1


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--reuse-entry', action='store_true')
    parser.add_argument('--grp', type=Path, default=ROOT / 'input-data/DUKE3D.GRP')
    args = parser.parse_args()
    if not args.reuse_entry:
        compile_entry(SOURCE, "app_main")
        for name, source in CALLABLES.items():
            compile_entry(source, name)
    package()
    sys.exit(verify(args.grp))
