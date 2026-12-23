"""Check compound 32/64-bit operations on the original emitted statement shape."""
from pathlib import Path
import subprocess
import tempfile

from test_browser_entry import MODULES, narrow_compound_bits


def test_mixed_width():
    folder = MODULES / 'source/duke3d/src'
    fragments = [s for f in folder.glob('*gamedef*.mjs')
                 if 'export function C_BitOrNextValue(' in (s := f.read_text(encoding='utf8'))]
    statement = next(line for fragment in fragments for line in fragment.splitlines() if 'cDeref(valptr, Int32Array)' in line and narrow_compound_bits(line) != line)
    assert narrow_compound_bits(statement) != statement
    cases = [-2**63, -(2**60)+7, -1, 0, 1, 2**31, 2**54+5, 2**63-1]
    native = '#include <cstdio>\nint main(){\n'
    script = """const i32=x=>x|0, cDeref=x=>x;
const valptr={value:0}, rhs={value:0n};
"""
    import re
    statement = re.sub(r'__cxx_global_cell_\w+\(\).value', 'rhs', statement)
    for op in ['|', '&', '^']:
        js = narrow_compound_bits(statement.replace(' | ', ' '+op+' '))
        for value in cases:
            native += '{int v=-8759; long long s=0x%xULL; v%s=s; printf("%%d\\n",v);}\n' % (value % (2**64), op)
            script += f'valptr.value=-8759;rhs.value={value}n;{js}console.log(valptr.value);\n'
    with tempfile.TemporaryDirectory() as tmp:
        exe = Path(tmp)/'test.exe'
        subprocess.run(['clang++','-x','c++','-','-o',exe],input=native+'}',text=True,check=True)
        expected = subprocess.check_output([exe],text=True)
    actual = subprocess.check_output(['node'],input=script,text=True)
    assert actual == expected
    print('24 native mixed-width comparisons passed')


if __name__ == '__main__':
    test_mixed_width()
