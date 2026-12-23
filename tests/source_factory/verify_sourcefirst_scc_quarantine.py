#!/usr/bin/env python3
"""Native parity for cross-unit recursive original functions."""
import json,subprocess,sys,tempfile
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'tools'))
sys.path.insert(0,str(ROOT/'work'))
from recover_browser_scc import validate_graph
import install_verified_fragment
from source_ast_to_js import NATIVE_POINTER_ABI
from source_fragment_imports import audit_fragment_imports

def run(args,cwd):
    p=subprocess.run(args,cwd=cwd,text=True,capture_output=True,timeout=60)
    assert not p.returncode,(args,p.stdout[-1000:],p.stderr[-1000:])
    return p.stdout

with tempfile.TemporaryDirectory(prefix='eduke-scc-') as td:
    root=Path(td); stage=root/'providers';stage.mkdir()
    (root/'a.cpp').write_text('extern "C" int B(int); extern "C" int A(int n){return n<1?5:n+B(n-1);}\n')
    (root/'b.cpp').write_text('extern "C" int A(int); extern "C" int B(int n){return n<1?7:n+A(n-1);}\n')
    (root/'native.cpp').write_text('#include <stdio.h>\nextern "C" int A(int); int main(){for(int i=0;i<128;i++)printf("%d\\n",A(i));}\n')
    native=root/('native.exe' if sys.platform=='win32' else 'native')
    run(['clang++','a.cpp','b.cpp','native.cpp','-o',str(native)],root)
    expected=run([str(native)],root).splitlines()
    def compile_source(source,name,out,extra=()):
        run([sys.executable,str(ROOT/'tools/source_ast_to_js.py'),'--root',str(root),'--source',source,'--out-dir',str(out),'--filter',name,'--exact-filter',*extra],ROOT)
        return out/(source+'.manifest.json')
    proof=json.loads(compile_source('b.cpp','B',root/'before').read_text());proof_path=root/'proof.json';proof_path.write_text(json.dumps([proof]))
    for source in ('a.cpp','b.cpp'):
        path=stage/(source+'.mjs');path.write_text('// Original empty facade.\n')
        path.with_suffix('.manifest.json').write_text(json.dumps({'source':source,'native_pointer_abi':NATIVE_POINTER_ABI,'definitions':[],'imports':[],'found':0,'emitted':0,'blocked':0}))
    owners={'A':'a.cpp','B':'b.cpp'};index=root/'index.json';index.write_text(json.dumps(owners));options=['--project-symbols',str(index),'--import-root',str(stage)]
    first=compile_source('a.cpp','A',root/'first',[*options,'--quarantine-function-catalog',str(proof_path)])
    contract=json.loads(first.read_text())['module_fragment'];assert contract['provider_exports_and_storage_abi_verified'] is False and contract['deferred_function_imports'][0]['name']=='B'
    def install(manifest,name,deferred=False):
        previous=sys.argv
        try:
            sys.argv=['install_verified_fragment.py','--manifest',str(manifest),'--target',str(stage),'--exports',name,'--report',str(root/(name+'.json'))]
            install_verified_fragment.main(quarantine_deferred=deferred)
        finally:sys.argv=previous
    try:install(first,'A')
    except ValueError as e:assert 'transaction verification' in str(e),e
    else:raise AssertionError('ordinary install accepted quarantine')
    install(first,'A',True)
    try:validate_graph(stage)
    except ValueError as e:assert 'Unresolved SCC import' in str(e),e
    else:raise AssertionError('incomplete SCC passed full graph validation')
    second=compile_source('b.cpp','B',root/'second',options);assert json.loads(second.read_text())['module_fragment']['provider_exports_and_storage_abi_verified']
    install(second,'B')
    validate_graph(stage)
    for name in ('A','B'):
        assert not audit_fragment_imports([name],owners,{}, {},stage,NATIVE_POINTER_ABI,lambda name:name)
    actual=run(['node','--input-type=module','-e','import('+json.dumps((stage/'a.cpp.mjs').as_uri())+').then(m=>{for(let i=0;i<128;i++)console.log(m.A(i));})'],root).splitlines()
    assert actual==expected
    print('PASS verified SCC exact imports and 128 native/Node recursive calls')
