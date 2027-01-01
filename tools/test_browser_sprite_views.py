"""Compare the three original game.cpp template bodies and JS view selection."""
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess
import os

root=Path(__file__).resolve().parents[1]
src=(root/'factory-output/source-tree/eduke32-master/source/duke3d/src/game.cpp').read_text(encoding='utf8')
templates=src[src.index('template <int rotations>\nstatic int getofs_viewtype'):src.index('// XXX:',src.index('static int getofs_viewtype_mirrored'))]
with TemporaryDirectory() as d:
    path=Path(d)
    cpp=path/'views.cpp'
    exe=path/('views.exe' if os.name=='nt' else 'views')
    cpp.write_text('#include <cstdint>\n#include <cstdio>\n'+templates+r'''
int main() {
  for(int a=-2048;a<2048;a++) {
    for(int flags=0;flags<=4;flags+=4) {
      uint16_t c=0x411|flags;
      int f=getofs_viewtype_mirrored<5>(c,a); printf("%d %u ",f,c);
      f=getofs_viewtype_mirrored<7>(c,a); printf("%d %u ",f,c);
      f=getofs_viewtype_mirrored<9>(c,a); printf("%d %u ",f,c);
      f=viewtype_mirror<7>(c,getofs_viewtype<16>(a)&7); printf("%d %u\n",f,c);
    }
  }
}
''')
    subprocess.run(['clang++','-O2',str(cpp),'-o',str(exe)],check=True)
    native=subprocess.check_output([str(exe)],text=True)
    js=subprocess.check_output(['node','--input-type=module','-e',r'''
import {getofs_viewtype as offset,getofs_viewtype_mirrored as mirrored,viewtype_mirror as mirror} from './tools/browser_sprite_views.mjs';
for(let a=-2048;a<2048;a++) for (const flags of [0,4]) {
  const c={value:0x411|flags};
  console.log(mirrored(5,c,a),c.value,mirrored(7,c,a),c.value,mirrored(9,c,a),c.value,mirror(7,c,offset(16,a)&7),c.value);
}
'''],cwd=root,text=True)
    assert native==js
    print('32768 sprite frame and flip comparisons passed')
