"""Exercise the browser CON lowering on duplicate labels and relocation chains."""
import json
import re
import subprocess
import tempfile
from pathlib import Path

from test_browser_entry import BUILD, ROOT, fold_offset_chains, index_tile_labels


def test_labels():
    original = (ROOT / 'factory-output/browser-classic/source-tree/eduke32-master/source/duke3d/src/gamedef.cpp').read_text(encoding='utf8')
    function = original[original.index('static int C_GetLabelIndex(int32_t val, int type)'):]
    function = function[:function.index('\n}')+2]
    codes = [3, 2, 3, 1, 2, -1, 30719, 30720, 2, 4, 0]
    types = [0, 1, 2, 0, 2, 1, 128, 64, 0, 0, 1]
    native = f"""#include <stdint.h>
#include <stdio.h>
int g_labelCnt={len(codes)};
int labelcode[]={{{','.join(map(str,codes))}}};
uint8_t labeltype[]={{{','.join(map(str,types))}}};
{function}
int main(){{for(int i=0;i<30720;++i)printf("%d\\n",C_GetLabelIndex(i,-1));}}"""
    with tempfile.TemporaryDirectory() as tmp:
        exe = Path(tmp)/'labels.exe'
        subprocess.run(['clang++','-x','c++','-','-o',exe],input=native,text=True,check=True)
        expected = subprocess.check_output([exe],text=True)
    source = (BUILD/'source/duke3d/src/gamedef.cpp.entry.mjs').read_text(encoding='utf8')
    label_js = index_tile_labels(source)
    setup = label_js[label_js.index('  const typedLabels ='):].split('  __source_control_')[0]
    lookup, = re.findall(r'index = typedLabels.get.*?;', label_js)
    lookup = re.sub(r'__cxx_scope_\d+_i', 'i', lookup)
    script = f"""
const data=[{len(codes)}, {json.dumps(codes)}, {json.dumps(types)}];
const cPointerOffset=(a,i)=>a[i], cDeref=value=>({{value}});
"""
    for n, cell in enumerate(re.findall(r'__cxx_global_cell_\w+', setup)):
        script += f'const {cell}=()=>({{value:data[{n}]}});\n'
    script += setup + 'let index;for(let i=0;i<30720;i++){' + lookup + 'console.log(index);}'
    assert subprocess.check_output(['node'],input=script,text=True) == expected
    print('30720 original C++ label lookups matched the browser index')


def test_chains():
    original = (BUILD/'source/duke3d/src/gamedef.cpp.entry.mjs').read_text(encoding='utf8')
    lowered = fold_offset_chains(original)
    assert lowered.count('let __word_offset_') == 2
    assert lowered == fold_offset_chains(lowered)
    assert 'cSourceAddresses.decode((cDeref(cPointerOffset(stateEnd, 2,' not in lowered


if __name__ == '__main__':
    test_labels()
    test_chains()
