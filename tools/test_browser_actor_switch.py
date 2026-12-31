import json
import re
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory
from browser_actor_switch import switch_table

root=Path(__file__).resolve().parents[1]
src=root/'factory-output/browser-classic/source-tree/eduke32-master/source/duke3d/src'
cases,body=switch_table(src)
labels=re.findall(r'case (\w+__):',body)
code="""
#include <cstdio>
#include <cstdint>
#define UNREFERENCED_PARAMETER(x) ((void)(x))
#define PN(x) (x)
using bssize_t=long long;
int FURY;
constexpr int MULTISWITCH=4090,ACCESSSWITCH=4100,ACCESSSWITCH2=4107;
int tileGetMapping(int x){return x==5000 ? 1155 : x;}
"""+''.join(f'constexpr int {k}={v};\n' for k,v in zip(labels,cases))+"""
int A_CheckSwitchTile(int spriteNum) {
"""+body+"""
}
int main(){
  for(FURY=0; FURY<2; ++FURY)
    for(int i=-1;i<30720;++i) putchar('0'+A_CheckSwitchTile(i));
}
"""
with TemporaryDirectory() as d:
    cpp=Path(d)/'switch.cpp'
    exe=cpp.with_suffix('.exe')
    cpp.write_text(code)
    subprocess.run(['clang++',cpp,'-o',exe],check=True)
    native=subprocess.check_output([exe])
    js="""
import {isSwitch} from './tools/browser_actor_switch.mjs';
const cases=new Set("""+json.dumps(cases)+""");
const tiles={MULTISWITCH:4090,ACCESSSWITCH:4100,ACCESSSWITCH2:4107};
let s='';
for(let fury=0;fury<2;fury++) for(let i=-1;i<30720;i++)
  s+=isSwitch(i,fury,tiles,x=>x===5000 ? 1155 : x,cases);
process.stdout.write(s);
"""
    actual=subprocess.check_output(['node','--input-type=module','-'],input=js.encode(),cwd=root)
    assert actual==native and len(actual)==61442
    print('A_CheckSwitchTile matched native for',len(actual),'cases')
