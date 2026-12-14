"""Filtered namespace-owned packed POD assignment versus original native C++."""
import base64,json,os,subprocess,sys,tempfile
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
def run(args,cwd=ROOT):
 p=subprocess.run(list(map(str,args)),cwd=cwd,capture_output=True,text=True,timeout=120);assert p.returncode==0,(p.stdout[-1500:],p.stderr[-2500:]);return p.stdout
with tempfile.TemporaryDirectory(prefix='scoped-packed-assignment-',dir=ROOT/'work') as directory:
 p=Path(directory)
 (p/'records.hpp').write_text('''#pragma once
namespace library {struct __attribute__((packed)) Divider {unsigned magic;unsigned char more;};
static inline Divider generate(unsigned x){return {x*1664525u+1013904223u,(unsigned char)(x%31)};}}
struct Holder {library::Divider divide;};
''')
 (p/'unit.cpp').write_text('''#include "records.hpp"
static Holder state;
extern "C" void initialize(unsigned n){state.divide=library::generate(n);}
extern "C" unsigned read_magic(){return state.divide.magic;}
extern "C" unsigned read_more(){return state.divide.more;}
''')
 run([sys.executable,ROOT/'tools/source_ast_to_js.py','--root',p,'--source','unit.cpp','--filter','initialize,read_magic,read_more',
      '--exact-filter','--dependency-closure','--header-dependency-closure','--header-inlines','--out-dir',p/'out'])
 manifest=json.loads((p/'out/unit.cpp.manifest.json').read_text());assert manifest['blocked']==0,manifest
 (p/'main.cpp').write_text('''#include <cstdio>
extern "C" void initialize(unsigned);extern "C" unsigned read_magic();extern "C" unsigned read_more();
int main(){for(unsigned i=0;i<1024;i++){initialize(i*314159u);printf("%u,%u\\n",read_magic(),read_more());}}
''')
 exe=p/'native.exe';run(['clang++','-std=c++14',p/'unit.cpp',p/'main.cpp','-o',exe]);expected=run([exe]).splitlines()
 (p/'check.mjs').write_text('import * as m from '+json.dumps((p/'out/unit.cpp.mjs').as_uri())+';\nfor(let i=0;i<1024;i++){m.initialize(i*314159);console.log(`${m.read_magic()},${m.read_more()}`);}\n')
 assert run(['node',p/'check.mjs']).splitlines()==expected
print('PASS 2048 native values: filtered source, original header identity, scoped packed POD move assignment and retained field storage')

with tempfile.TemporaryDirectory(prefix='existing-record-assignment-',dir=ROOT/'work') as directory:
 p=Path(directory)
 (p/'unit.cpp').write_text(r'''
#include <stdint.h>
struct Brief {
    Brief() { name[0]='x'; version=7; }
    uint8_t name[7];
    uint8_t version=0;
};
struct Entry {
    Brief info;
    union { struct { unsigned autoSave:1; unsigned unreadable:1; }; uint8_t flags; };
    void mark(uint8_t value) { info.version=value; flags=value+9; }
};
extern "C" int copy_entry(Entry *destination, Entry const *source) {
    destination[1].mark(source->info.version);
    destination[0]=*source;
    return destination->info.name[0]+destination[1].info.version+destination->flags;
}
''')
 (p/'main.cpp').write_text(r'''
#include <cstdio>
#include "unit.cpp"
int main() {
    static_assert(sizeof(Entry)==12,"LP64 record extent");
    for(int i=0;i<256;i++) {
        Entry from, to[2];
        auto *original=reinterpret_cast<unsigned char *>(&from);
        for(int j=0;j<12;j++) original[j]=static_cast<unsigned char>(i+j*13);
        for(int j=0;j<24;j++) reinterpret_cast<unsigned char *>(to)[j]=0xa5;
        int result=copy_entry(to,&from);
        std::printf("%d",result);
        for(unsigned char byte: *reinterpret_cast<unsigned char (*)[24]>(to)) std::printf(",%u",byte);
        std::printf("\n");
    }
}
''')
 exe=p/'native.exe'
 run(['clang++','-std=c++14',p/'main.cpp','-o',exe]);expected=run([exe]).splitlines()
 run([sys.executable,ROOT/'tools/source_ast_to_js.py','--root',p,'--source','unit.cpp','--filter','copy_entry',
      '--exact-filter','--dependency-closure','--require-record-layouts','--out-dir',p/'out'])
 generated=p/'out/unit.cpp.mjs'
 manifest=json.loads(generated.with_suffix('.manifest.json').read_text())
 selected=next(row for row in manifest['definitions'] if row['source_name']=='copy_entry')
 assert selected['status']=='source-first',selected
 generated_source=generated.read_text()
 assert 'existing_copy_spans' in generated_source
 assert '__source_byte_method_mark_' in generated_source
 compare='''() => {
const values=[];
for(let i=0;i<256;i++) {
  const from=Uint8Array.from({length:12},(_,j)=>i+j*13),to=new Uint8Array(24).fill(0xa5);
  const result=copy_entry(to,from);
  if (from.some((value,j)=>value!==((i+j*13)&255))) throw Error("Source record changed");
  values.push([result,...to].join(","));
}
return values;
}'''
 (p/'checked.mjs').write_text('import {copy_entry} from '+json.dumps(generated.as_uri())+
     ';\nconsole.log(('+compare+')().join("\\n"));\n')
 assert run(['node',p/'checked.mjs']).splitlines()==expected
 browser_path=os.environ.get('EDUKE_CHROMIUM_EXECUTABLE')
 if browser_path:
  from playwright.sync_api import sync_playwright
  with sync_playwright() as p_api:
   browser=p_api.chromium.launch(executable_path=browser_path,headless=True)
   page=browser.new_page()
   url='data:text/javascript;base64,'+base64.b64encode(generated.read_bytes()).decode()
   assert page.evaluate('async url => {const {copy_entry}=await import(url);return ('+compare+')();}',url)==expected
   browser.close()
print('PASS 256 native comparisons for assignment into an existing record with authored initialization and union flags')
