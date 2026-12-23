"""Native/browser proof of source-owned nested union storage across fragments."""
import copy, functools, hashlib, json, os, subprocess, sys, tempfile, threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT/'tools'))
from source_private_record_schema import private_record_schema_compatible, private_record_projection_matches
from source_first_global_link import storage_import_error
from source_ast_to_js import private_address_binding
from expose_verified_private_storage import expose
from browser_target_closure import active_exports

def run(args,ok=True):
    p=subprocess.run(args,cwd=ROOT,capture_output=True,text=True,timeout=120)
    assert (p.returncode==0)==ok,(args,p.stdout,p.stderr)
    return p.stdout

with tempfile.TemporaryDirectory(prefix='source-private-nested-') as temporary:
    temp=Path(temporary);source=temp/'source';source.mkdir();owner=temp/'owner';fragment=temp/'fragment'
    (source/'coords.hpp').write_text('''
template<class T> struct Coordinates {
    T x, y;
    const Coordinates<T> operator*(const Coordinates<T> rhs) const {
        return {(T)(x * rhs.x), (T)(y * rhs.y)};
    }
};
''')
    (source/'owner.cpp').write_text('''
#include "coords.hpp"
struct Packed {unsigned magic; unsigned char more;} __attribute__((packed));
struct Prime {unsigned v; Packed d;};
struct Table {union {unsigned size; Prime prime;}; unsigned short *items; unsigned short *columns[2];};
static unsigned short state=123;
static Table table={256,0,{nullptr,nullptr}};
static Coordinates<int> coords={7,9};
extern "C" int owner_read(){return table.prime.v+table.prime.d.magic+table.prime.d.more
    +(table.items?*table.items:0)+(table.columns[0]?*table.columns[0]:0)+(table.columns[1]?*table.columns[1]:0);}
extern "C" Table *owner_address(){return &table;}
extern "C" int fragment_step(int x){
  table.size+=x;
  table.prime.d.magic=x*3;
  table.prime.d.more=x;
  table.items=&state;
  table.columns[x&1]=&state;
  *table.columns[x&1]+=x;
  coords = {x, x + 7};
  const auto scaled = coords * Coordinates<int>{2, 3};
  const int sum = table.prime.v+table.prime.d.magic+table.prime.d.more+state;
  return &table==owner_address() && table.columns[x&1]==table.items ? sum + scaled.x + scaled.y : -1;
}
''')
    compiler=[sys.executable,str(ROOT/'tools/source_ast_to_js.py'),'--root',str(source),'--source','owner.cpp']
    run(compiler+['--out-dir',str(owner),'--require-record-layouts','--header-dependency-closure'])
    manifest=json.loads((owner/'owner.cpp.manifest.json').read_text())
    for name in ('state','table','coords','owner_read','owner_address','fragment_step'):
        assert next(r for r in manifest['definitions'] if r['name']==name)['status']=='source-first',manifest
    cells={r['name']:r for r in manifest['private_storage_exports']}
    assert set(cells)=={'state','table','coords'},cells
    schema=cells['table']['byte_record'];assert private_record_schema_compatible(schema),schema
    assert schema['fields']['columns']['dims']==[2],schema
    coords_schema=cells['coords']['byte_record']
    assert coords_schema['prototype'].startswith('__cxx_record_Coordinates_'),coords_schema
    negatives=[{**coords_schema,'prototype':'Array'},{**coords_schema,'projection':True}]
    bad=copy.deepcopy(schema);bad['fields']['items']['size']=True;negatives.append(bad)
    bad=copy.deepcopy(schema);bad['arrayAlign']=3;negatives.append(bad)
    bad=copy.deepcopy(schema);bad['fields']['items']['offset']=0;negatives.append(bad)
    bad=copy.deepcopy(schema);bad['fields']['columns']['offset']=schema['fields']['items']['offset'];negatives.append(bad)
    for invalid in ([],[True],[0],[3],[2,2]):
        bad=copy.deepcopy(schema);bad['fields']['columns']['dims']=invalid;negatives.append(bad)
    for second in ({'offset':0,'size':8,'native':'BigUint64Array'}, {'offset':0,'size':8,'pointer':True}):
        negatives.append({'size':8,'align':8,'arrayAlign':1,'union':True,'overlaps':True,
                          'fields':{'pointer':{'offset':0,'size':8,'pointer':True},'other':second}})
    negatives.append({'size':1,'align':1,'arrayAlign':1,'union':False,'overlaps':False,
                      'fields':{'value':{'offset':0,'size':True,'native':'Uint8Array'}}})
    for bad in negatives:assert not private_record_schema_compatible(bad),bad
    # A borrowed scalar projection must match every original owner field.
    def project(record):
        result=copy.deepcopy(record);result['projection']=True
        for field in result['fields'].values():
            if 'byteRecord' in field:field['byteRecord']=project(field['byteRecord'])
        return result
    scalar_schema={'size':4,'align':4,'arrayAlign':1,'union':False,'overlaps':False,
                   'fields':{'value':{'offset':0,'size':4,'native':'Int32Array'}}}
    view=project(scalar_schema)
    assert private_record_projection_matches(view,scalar_schema)
    assert not private_record_projection_matches({**view,'fields':{}},scalar_schema)
    assert not private_record_projection_matches({**view,'size':8},scalar_schema)
    assert not private_record_projection_matches({**view,'projection':False},scalar_schema)
    # Simulate the saved owner without private exports; retain all its bytes.
    legacy=temp/'legacy';legacy.mkdir();old=copy.deepcopy(manifest);code=(owner/'owner.cpp.mjs').read_text()
    for name,cell in cells.items():code=code.replace('export function '+cell['binding']+'() { return '+private_address_binding('owner.cpp',name)+'(); }','')
    old.pop('private_storage_exports')
    for row in old['definitions']:row.pop('private_storage',None)
    (legacy/'owner.cpp.mjs').write_text(code);(legacy/'owner.cpp.manifest.json').write_text(json.dumps(old))
    legacy_module=legacy/'owner.cpp.mjs'
    address_probe=owner/'owner.cpp.manifest.json'
    zero_start=code.index('function cZeroAggregate(schema, prototypes={}) {')
    zero_end=code.index('\n}',zero_start)+2
    legacy_zero=code[zero_start:zero_end].replace('function cZeroAggregate(schema, prototypes={}) {',
        'const cZeroAggregate = (schema, prototypes={}) => {',1)+';'
    legacy_code=code[:zero_start]+legacy_zero+code[zero_end:]
    scalar_read="get:()=>view['get'+suffix](field.offset,true)"
    assert legacy_code.count(scalar_read)==1
    legacy_module.write_text(legacy_code.replace(scalar_read,scalar_read.replace('offset','offset+1')))
    mismatched_original=legacy_module.read_bytes()
    try:
        expose(address_probe,legacy,['coords'],temp/'upgrade.json')
        raise AssertionError('A changed record constructor passed the byte ABI check')
    except ValueError as failure:
        assert str(failure)=='Original record storage runtime differs: coords',failure
    assert legacy_module.read_bytes()==mismatched_original
    legacy_module.write_text(legacy_code)
    original=legacy_module.read_bytes()
    proof=expose(address_probe,legacy,['state','table','coords'],temp/'upgrade.json')
    assert [row.get('record_runtime_verification') for row in proof['proofs']]==[
        None,'verified-compatible-revision','verified-compatible-revision'],proof
    assert legacy_module.read_bytes().startswith(original)
    owner=temp/'facade';owner.mkdir()
    shard=owner/'_source_legacy_owner_cpp_fixture.mjs';shard.write_bytes(original)
    names=sorted(active_exports(shard))
    facade=owner/'owner.cpp.mjs'
    facade.write_text('export { '+', '.join(names)+' } from "./'+shard.name+'";\n')
    old['module_fragments']=[{'module':shard.name,'sha256':hashlib.sha256(original).hexdigest(),
        'original_source':'owner.cpp','exports':names,'reexports':names}]
    manifest_path=owner/'owner.cpp.manifest.json'
    manifest_path.write_text(json.dumps(old))
    expose(address_probe,owner,['state','table','coords'],temp/'facade-upgrade.json')
    manifest=json.loads(manifest_path.read_text())
    assert shard.read_bytes().startswith(original)
    assert manifest['module_fragments'][0]['sha256']==hashlib.sha256(shard.read_bytes()).hexdigest()
    assert {cell['binding'] for cell in cells.values()}<=active_exports(facade)
    index=temp/'symbols.json';index.write_text(json.dumps({name:'owner.cpp' for name in ('state','table','coords','owner_address','owner_read')}))
    run(compiler+['--filter','fragment_step','--out-dir',str(fragment),'--project-symbols',str(index),
        '--import-root',str(owner),'--dependency-closure','--header-dependency-closure','--require-record-layouts'])
    fm=json.loads((fragment/'owner.cpp.manifest.json').read_text())
    assert next(r for r in fm['definitions'] if r['name']=='fragment_step')['status']=='source-first',fm
    assert not any(r['kind']=='VarDecl' for r in fm['definitions']),fm
    units={'owner.cpp':{'manifest':manifest,'module':owner/'owner.cpp.mjs'}}
    deps=[r for r in fm['imports'] if r.get('abi')=='source-private-cell/1']
    assert {r['name'] for r in deps}=={'state','table','coords'},deps
    for dep in deps:
        assert storage_import_error(dep,units) is None
        for key,value in [('consumer_source','other.cpp'),('owner_source','other.cpp')]:
            assert storage_import_error({**dep,key:value},units)
        if dep['name']=='coords':
            bad=copy.deepcopy(dep);bad['byte_record']['prototype']='__cxx_record_Coordinates_'+'f'*16
            assert storage_import_error(bad,units)
        if dep['name']=='table':
            bad=copy.deepcopy(dep);bad['byte_record']['fields']['items']['offset']=8
            assert storage_import_error(bad,units)
    (source/'other.cpp').write_text('struct Table; extern Table table; Table *forbidden(){return &table;}')
    run([sys.executable,str(ROOT/'tools/source_ast_to_js.py'),'--root',str(source),'--source','other.cpp',
        '--out-dir',str(temp/'other'),'--project-symbols',str(index),'--import-root',str(owner)])
    forbidden=json.loads((temp/'other/other.cpp.manifest.json').read_text())
    assert forbidden['emitted']==0 and forbidden['blocked']==1 and not forbidden['imports'],forbidden
    native=temp/('native.exe' if os.name=='nt' else 'native');driver=temp/'driver.cpp'
    driver.write_text('#include <stdio.h>\nextern "C" int fragment_step(int);extern "C" int owner_read();\nint main(){for(int i=1;i<=256;i++){int v=fragment_step(i);printf("%d %d\\n",v,owner_read());}}\n')
    run(['clang++','-std=c++14',str(source/'owner.cpp'),str(driver),'-o',str(native)])
    expected=[[int(v) for v in line.split()] for line in run([str(native)]).splitlines()]
    runner=temp/'runner.mjs';runner.write_text('import {fragment_step} from "./fragment/owner.cpp.mjs";\nimport {owner_read} from "./facade/owner.cpp.mjs";\n'
        'export const actual=Array.from({length:256},(_,i)=>{const v=fragment_step(i+1);return [v,owner_read()];});\n'
        'if(typeof window==="undefined")console.log(JSON.stringify(actual));else window.actual=actual;\n')
    actual=json.loads(run(['node',str(runner)]));assert actual==expected,(actual[:4],expected[:4])
    report={'passed':True,'native_node_cases':len(expected),'private_storage_reinitialized':False,
        'original_address_identity_verified':True,'nested_union_alias_verified':True,
        'private_pointer_array_alias_verified':True,'active_facade_private_address_verified':True,
        'private_template_prototype_assignment_verified':True,
        'cross_source_access_rejected':True,'contract_tamper_rejected':True,
        'pointer_overlap_rejected':True,'schema_negative_cases':len(negatives),'gameplay_verified':False}
    if os.environ.get('EDUKE_CHROMIUM_EXECUTABLE'):
        from playwright.sync_api import sync_playwright
        class Quiet(SimpleHTTPRequestHandler):
            extensions_map={**SimpleHTTPRequestHandler.extensions_map,'.mjs':'text/javascript'}
            def log_message(self,*args):pass
        class Server(ThreadingHTTPServer):request_queue_size=128
        (temp/'index.html').write_text('<script type="module" src="runner.mjs"></script>')
        server=Server(('127.0.0.1',0),functools.partial(Quiet,directory=str(temp)))
        thread=threading.Thread(target=server.serve_forever,daemon=True);thread.start()
        try:
            with sync_playwright() as p:
                browser=p.chromium.launch(executable_path=os.environ['EDUKE_CHROMIUM_EXECUTABLE'],headless=True)
                page=browser.new_page();errors=[];page.on('pageerror',lambda error:errors.append(str(error)))
                page.goto(f'http://127.0.0.1:{server.server_port}/');page.wait_for_function('Array.isArray(window.actual)')
                assert page.evaluate('window.actual')==expected and not errors,errors
                report.update(chromium_cases=len(expected),browser_version=browser.version);browser.close()
        finally:server.shutdown();server.server_close();thread.join()
    (ROOT/'reports/oct26-private-nested-parity.json').write_text(json.dumps(report,indent=2)+'\n')
    print(json.dumps(report,indent=2))
