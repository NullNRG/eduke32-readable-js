"""A grouped Clang filter retains only the requested original declarations."""
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory


ROOT = Path(__file__).resolve().parents[2]


def main():
    with TemporaryDirectory(prefix='eduke-exact-group-') as directory:
        root = Path(directory)
        (root / 'unit.cpp').write_text(
            'int menu_first(int x) { return x+1; }\n'
            'namespace menu_nested { int menu_second(int x) { return x+2; } }\n'
            'int menu_first_extra(int x) { return x+1000; }\n',
            encoding='utf-8')
        command = [sys.executable, ROOT / 'tools/source_ast_to_js.py',
                   '--root', root, '--source', 'unit.cpp', '--filter', 'menu_first,menu_second',
                   '--exact-filter']
        graphs = []
        for path, flags in [('exact', []), ('group', ['--group-filter', 'menu_'])]:
            output = root / path
            subprocess.run([*command, *flags, '--out-dir', output], check=True,
                           cwd=ROOT, capture_output=True, text=True, timeout=90)
            manifest = json.loads((output / 'unit.cpp.manifest.json').read_text())
            assert manifest['blocked'] == 0, manifest
            exports = {row['source_name']: row['name'] for row in manifest['definitions']}
            assert set(exports) == {'menu_first', 'menu_second'}, exports
            module = (output / 'unit.cpp.mjs').as_uri()
            result = subprocess.check_output(
                ['node', '--input-type=module', '-e',
                 f'import * as unit from {json.dumps(module)};'
                 f'console.log(unit.{exports["menu_first"]}(41),unit.{exports["menu_second"]}(40));'],
                text=True, timeout=30)
            graphs.append(result.strip())
        assert graphs == ['42 42', '42 42'], graphs
    print('Grouped Clang extraction preserves exact top-level and namespaced declarations.')


if __name__ == '__main__':
    main()
