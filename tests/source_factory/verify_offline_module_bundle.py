"""Verify original-source facade mechanics in an offline Chromium file."""
import os
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright


sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools'))
from bundle_modules import bundle, inline_graph


def main():
    with TemporaryDirectory(prefix='eduke-offline-modules-') as directory:
        root = Path(directory)
        sources = {
            'entry.mjs': "export { count, update } from './facade.mjs';\n"
                         "export const untouched = './facade.mjs';\n"
                         "// import('comment only')\n",
            'facade.mjs': "export { count }\n  from './cell.mjs';\nexport * from './ops.mjs';",
            'cell.mjs': "import { update } from './ops.mjs';\nexport let count = 1;\n"
                        "export function set(value) { count = value; }\n"
                        "export function run() { return update(); }",
            'ops.mjs': "import { count, set } from './cell.mjs';\n"
                       "export function update() { set(count + 1); return count; }",
        }
        for name, source in sources.items():
            (root / name).write_text(source, encoding='utf-8')
        page = root / 'offline.html'
        assert bundle(root, 'entry.mjs', page, 'Offline imports', [])['modules'] == 4
        with sync_playwright() as playwright:
            with playwright.chromium.launch(executable_path=os.getenv('EDUKE_CHROMIUM_EXECUTABLE')) as chromium:
                tab = chromium.new_page(offline=True)
                errors = []
                tab.on('pageerror', lambda error: errors.append(str(error)))
                tab.goto(page.as_uri())
                result = tab.evaluate('''() => {
                    const module = globalThis.EDukeNativeRuntime;
                    return [module.count, module.update(), module.count, module.untouched];
                }''')
                assert result == [1, 2, 2, './facade.mjs'] and not errors, (result, errors)
        for rejected in ("import './missing.mjs';", "export * from 'https://example.invalid/a.mjs';",
                         "import('./cell.mjs');"):
            (root / 'bad.mjs').write_text(rejected, encoding='utf-8')
            try:
                inline_graph(root, 'bad.mjs')
            except ValueError:
                continue
            raise AssertionError('Unexpectedly packed '+rejected)
    print('Offline ESM re-exports, cyclic live bindings and invalid import rejection passed.')


if __name__ == '__main__':
    main()
