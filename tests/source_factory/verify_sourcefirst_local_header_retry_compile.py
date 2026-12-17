"""Recover an independently instantiated original C++ header class after incompatible import."""
import json, subprocess, sys, tempfile
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'work'))
from recover_boot_reachable import recover_local_header_symbols

def run(args, ok=True):
    r=subprocess.run(list(map(str,args)),cwd=ROOT,capture_output=True,text=True,timeout=90)
    if ok: assert r.returncode==0,(r.stdout[-1000:],r.stderr[-2000:])
    return r

with tempfile.TemporaryDirectory() as folder:
    root=Path(folder);out=root/'owner';stage=root/'consumer'
    (root/'vec.hpp').write_text('''template<class T>struct Vec { T x,y;
    const Vec<T> operator+(Vec<T>b)const{return {T(x+b.x),T(y+b.y)};}
    const Vec<T> operator-(Vec<T>b)const{return {T(x-b.x),T(y-b.y)};}
};''')
    (root/'one.cpp').write_text('#include "vec.hpp"\nextern "C" int first(int n){Vec<int>a{n,n+3},b{7,9};auto c=a+b;return c.x+c.y;}\n')
    (root/'two.cpp').write_text('#include "vec.hpp"\nextern "C" int second(int n){Vec<int>a{n,n+3},b{7,9};auto c=a-b;return c.x+c.y;}\n')
    (root/'main.cpp').write_text('#include <cstdio>\nextern "C" int first(int),second(int);int main(){for(int n=-256;n<256;n++)printf("%d %d\\n",first(n),second(n));}\n')
    exe=root/'native.exe';run(['clang++',root/'one.cpp',root/'two.cpp',root/'main.cpp','-o',exe])
    expected=run([exe]).stdout.splitlines()
    base=[sys.executable,ROOT/'tools/source_ast_to_js.py','--root',root,'--header-dependency-closure','--dependency-closure','--require-record-layouts']
    run([*base,'--source','one.cpp','--out-dir',out])
    owner=json.loads((out/'one.cpp.manifest.json').read_text())
    symbols={r['name']:'one.cpp' for r in owner['definitions'] if r['status']=='source-first'}
    index=root/'symbols.json';index.write_text(json.dumps(symbols))
    cmd=[*base,'--source','two.cpp','--out-dir',stage,'--project-symbols',index,'--import-root',out]
    result=run(cmd,False)
    assert result.returncode!=0,(result.stdout,result.stderr)
    catalog=json.loads((stage/'two.cpp.rejected-imports.json').read_text())
    updated, omitted=recover_local_header_symbols(catalog,'two.cpp',{'second'},symbols,out)
    assert len(omitted)==1 and set(symbols)-set(updated)==set(omitted)
    index.write_text(json.dumps(updated));run(cmd)
    manifest=json.loads((stage/'two.cpp.manifest.json').read_text())
    assert manifest['blocked']==0 and any(r['name'] in omitted and r['status']=='source-first' for r in manifest['definitions'])
    script=root/'run.mjs'
    script.write_text('import {first} from '+json.dumps((out/'one.cpp.mjs').as_uri())+';import {second} from '+json.dumps((stage/'two.cpp.mjs').as_uri())+';for(let i=-256;i<256;i++)console.log([first(i),second(i)].join(" "));')
    assert run(['node',script]).stdout.splitlines()==expected
print('PASS 1024 native/JS values after strict incompatible header import retry and independent local Clang emission.')
