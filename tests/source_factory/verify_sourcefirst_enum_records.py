#!/usr/bin/env python3
"""C++ native parity for Clang-proven enums nested in by-value POD records."""
from pathlib import Path
import json, subprocess, tempfile, sys
ROOT=Path(__file__).resolve().parents[2]

def run(command, cwd, timeout=100):
    result=subprocess.run(command,cwd=cwd,text=True,capture_output=True,timeout=timeout)
    assert result.returncode==0,(command,result.stdout[-1000:],result.stderr[-2000:])
    return result.stdout

with tempfile.TemporaryDirectory(prefix='eduke-enum-pod-') as temp:
    root=Path(temp)
    (root/'case.cpp').write_text(r'''
#include <stdint.h>
typedef enum Animation { None=-4, Return=11, Advance=23 } Animation;
typedef struct Link { int32_t id; Animation animation; } Link;
struct Menu { Link link; uint16_t width; int32_t flags; };
static Link zero;
static Link defaults[3]={{42,Advance},{19,None}};
static Menu current={{70,Return},39,5};
static Menu many[2]={ {{9,None},8,1} };
extern "C" int check(int i) {
    defaults[2].id=i;
    many[1].link.id=i+7;
    return zero.id+zero.animation+defaults[0].id+defaults[0].animation
       +defaults[1].animation+defaults[2].id+defaults[2].animation
       +current.link.id+current.link.animation+current.width+current.flags
       +many[0].link.id+many[0].link.animation+many[0].width+many[0].flags
       +many[1].link.id+many[1].link.animation;
}
''')
    (root/'main.cpp').write_text(r'''
#include <cstdio>
extern "C" int check(int);
int main(){ for(int i=0;i<256;i++)std::printf("%d\n",check(i)); }
''')
    run(['clang++','-std=c++14','case.cpp','main.cpp','-o','native'],root)
    native=run([str(root/'native')],root).splitlines()
    run([sys.executable,str(ROOT/'tools/source_ast_to_js.py'),'--root',str(root),
         '--source','case.cpp','--out-dir',str(root/'out')],root)
    generated=root/'out/case.cpp.mjs'
    manifest=json.loads(generated.with_suffix('.manifest.json').read_text())
    statuses={row['name']:row for row in manifest['definitions']}
    for name in ('zero','defaults','current','many','check'):
        assert statuses[name]['status']=='source-first',statuses[name]
    run(['node','--check',str(generated)],root)
    (root/'check.mjs').write_text('import {check} from '+json.dumps(generated.as_uri())+';\n'
        +'for(let i=0;i<256;i++) console.log(check(i));\n')
    transpiled=run(['node','check.mjs'],root).splitlines()
    assert transpiled==native,next(({'i':i,'native':a,'js':b}
        for i,(a,b) in enumerate(zip(native,transpiled)) if a!=b),None)
    print('PASS 256 Clang-enum POD / nested-record native-JavaScript comparisons')

with tempfile.TemporaryDirectory(prefix='eduke-inferred-enum-storage-') as temp:
    root=Path(temp)
    (root/'unit.cpp').write_text('''
typedef enum MenuType { Main, Confirm, Credits } MenuType;
typedef struct MenuRecord { MenuType type; unsigned short count; } MenuRecord;
typedef enum EntryType { Normal, Hidden, Highlighted } EntryType;
typedef struct EntryRecord { unsigned short count; EntryType type; } EntryRecord;
static int set_entry_type(EntryRecord *entry, int state) {
    entry->type = state ? Highlighted : Hidden;
    return entry->type * 2 + entry->count;
}
extern "C" int menu_type_read(MenuRecord *menu, EntryRecord *entry, int state) {
    menu->type = state ? Confirm : Credits;
    return menu->type + menu->count * 8 + set_entry_type(entry,state);
}
''',encoding='utf-8')
    (root/'main.cpp').write_text('''
#include <cstdio>
#include "unit.cpp"
int main() {
    static_assert(sizeof(MenuType)==1 && sizeof(MenuRecord)==4, "short-enum layout");
    static_assert(sizeof(EntryType)==1 && sizeof(EntryRecord)==4, "entry enum and storage layout");
    for (int i=0;i<256;i++) {
        MenuRecord record{Main, static_cast<unsigned short>(i*257)};
        EntryRecord entry{static_cast<unsigned short>(i*257),Normal};
        int value=menu_type_read(&record,&entry,i&1);
        std::printf("%d,%d,%d\\n",value,static_cast<int>(record.type),static_cast<int>(entry.type));
    }
}
''',encoding='utf-8')
    native=root/'enum-test.exe'
    run(['clang++','-std=c++14','-fshort-enums','main.cpp','-o',str(native)],root)
    expected=run([str(native)],root).splitlines()
    run([sys.executable,str(ROOT/'tools/source_ast_to_js.py'),'--root',str(root),
         '--source','unit.cpp','--filter','menu_type_read','--exact-filter','--require-record-layouts','--dependency-closure',
         '--extra=-fshort-enums','--out-dir',str(root/'out')],root)
    module=root/'out/unit.cpp.mjs'
    manifest=json.loads(module.with_suffix('.manifest.json').read_text())
    row,=[item for item in manifest['definitions'] if item['source_name']=='menu_type_read']
    assert row['status']=='source-first',row
    proofs=manifest['full_type_closure']['inferred_enum_storage']['proven']
    assert {name:proof['qualType'] for name,proof in proofs.items()}=={'MenuType':'unsigned char','EntryType':'unsigned char'},proofs
    assert 'set_entry_type' in manifest['dependency_closure']['additional_ast_filters']
    (root/'verify.mjs').write_text('import {menu_type_read} from '+json.dumps(module.as_uri())+''';
for(let i=0;i<256;i++) {
  const object=Uint8Array.of(0,0xa5,i,i);
  const entry=Uint8Array.of(i,i,0,0xa5);
  const value=menu_type_read(object,entry,i&1);
  if(object[1]!==0xa5||object[2]!==i||object[3]!==i) throw Error('enum write crossed its declared byte');
  if(entry[0]!==i||entry[1]!==i||entry[3]!==0xa5) throw Error('dependency enum write crossed its declared byte');
  console.log(value+','+object[0]+','+entry[2]);
}''',encoding='utf-8')
    assert run(['node','verify.mjs'],root).splitlines()==expected
    print('PASS 256 original Clang inferred-enum storage reads and writes with short enums')
