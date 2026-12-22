"""Original TU macro expansions retain genuine static records and addresses."""
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory


ROOT = Path(__file__).resolve().parents[2]


def main():
    with TemporaryDirectory(prefix='original-macro-storage-') as directory:
        root = Path(directory)
        source = root / 'unit.cpp'
        source.write_text('''struct Item { int height; };
#define MAKE(NAME,V) static Item ITEM_ ## NAME = { V }; static Item* PTR_ ## NAME = &ITEM_ ## NAME;
MAKE(Four, 4)
MAKE(Eight, 8)
int run(int n) { ITEM_Four.height+=n; return PTR_Four->height*10+PTR_Eight->height; }
''', encoding='utf-8')
        output = root / 'out'
        result = subprocess.run([
            sys.executable, ROOT / 'tools/source_ast_to_js.py', '--root', root,
            '--source', source.name, '--filter', 'ITEM_Four,ITEM_Eight,PTR_Four,PTR_Eight,run',
            '--exact-filter', '--group-filter', 'ITEM_', '--group-filter', 'PTR_',
            '--dependency-closure', '--require-record-layouts', '--out-dir', output,
        ], cwd=ROOT, capture_output=True, text=True, timeout=90)
        assert result.returncode == 0, (result.stdout, result.stderr)
        manifest = json.loads((output / 'unit.cpp.manifest.json').read_text())
        assert manifest['blocked'] == 0
        records = {row['name']:row for row in manifest['definitions']}
        for name in ('ITEM_Four','ITEM_Eight','PTR_Four','PTR_Eight'):
            row = records[name]
            assert row['status']=='source-first' and row['linkage']=='internal'
            assert row['macro_source_definition']['expansion_token']=='MAKE'
        runner = root / 'run.mjs'
        runner.write_text('import * as m from '+json.dumps((output/'unit.cpp.mjs').as_uri())+
                          ';console.log(m.run(3),m.run(2));',encoding='utf-8')
        observed = subprocess.check_output(['node',runner],text=True).strip()
        oracle = root / 'main.cpp'
        oracle.write_text('#include <cstdio>\nint run(int);int main(){int a=run(3),b=run(2);printf("%d %d\\n",a,b);}',encoding='utf-8')
        executable = root / ('oracle.exe' if sys.platform=='win32' else 'oracle')
        subprocess.run(['clang++',source,oracle,'-o',executable],check=True,cwd=ROOT)
        assert observed == subprocess.check_output([executable],text=True).strip() == '78 98'
    print('Verified original macro-generated static records and pointer identities against native C++.')


if __name__ == '__main__':
    main()
