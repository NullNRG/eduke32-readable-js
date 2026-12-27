"""Upgrade existing menu records in place, using the consumer Clang layout hashes."""
import hashlib
import json
import re
import subprocess
import tempfile
from pathlib import Path

from source_ast_to_js import global_storage_binding, GLOBAL_STORAGE_ABI
from source_record_array_storage import metadata
from source_record_data_access import layout_contract
from source_first_global_link import storage_import_error

OWNER = 'source/duke3d/src/menus.cpp'


def digest(schema):
    return hashlib.sha256(json.dumps(schema,sort_keys=True).encode()).hexdigest()


def record(size,align,**fields):
    return dict(size=size,align=align,arrayAlign=1,union=False,overlaps=False,fields=fields)


def integer(offset, signed=True):
    return dict(native='Int32Array' if signed else 'Uint32Array',offset=offset,size=4)


# menus.h layout candidates. Only use a byte-for-byte Clang schema match.
VECTOR = record(8,4,x=integer(0),y=integer(4))
RECORDS = {
    'struct MenuLink_t': record(8,4,linkID=integer(0),animation=integer(4,False)),
    'struct MenuPanel_t': record(24,8,title=dict(pointer=True,offset=0,size=8),
        previousID=integer(8),previousAnimation=integer(12,False),nextID=integer(16),nextAnimation=integer(20,False)),
    'struct MenuVerify_t': record(16,4,cursorpos=dict(byteRecord=VECTOR,offset=0),
        linkID=integer(8),animation=integer(12,False))
}


def upgrade(root):
    contracts=json.loads(Path(__file__).with_name('browser_menu_contracts.json').read_bytes())
    facade=root/(OWNER+'.mjs')
    manifest=facade.with_suffix('.manifest.json')
    proof=json.loads(manifest.read_bytes())
    files={p:p.read_text(encoding='utf8') for p in facade.parent.glob('*legacy_menus*.mjs')}
    files[facade]=facade.read_text(encoding='utf8')
    exports=[]
    for name,dep in contracts.items():
        row,=[r for r in proof['definitions'] if r['name']==name and r['status']=='source-first']
        if row['kind']!='VarDecl' or row['original_type']!=dep['original_type']:
            raise ValueError((name,row.get('original_type'),dep['original_type']))
        start='export let '+name+' = '
        (path,line),=[(p,line) for p,src in files.items() for line in src.splitlines() if line.startswith(start)]
        code=line[len(start):]
        if dep['abi']=='source-byte-record-array/1':
            storage=row['object_storage']
            if not code.startswith('cByteRecordNDArray('): raise ValueError(name)
            schema,end=json.JSONDecoder().raw_decode(code,code.index('{'))
            if (digest(schema)!=storage['schema_sha256'] or storage['stride']!=schema['size']
                    or not code[end:].startswith(', '+json.dumps(storage['dimensions'])+',')):
                raise ValueError('Array shape mismatch '+name)
            storage.update(metadata(schema))
            continue
        if code.startswith('cMarkAggregate((') and code.endswith('));'):
            schema=RECORDS[row['original_type']]
            values=code[len('cMarkAggregate(('):-3]
            replacement=start+'cInitByteRecord('+json.dumps(schema,sort_keys=True)+', cStaticInitializerValues('+values+'), null, {});'
            files[path]=files[path].replace(line,replacement)
        elif code.startswith('cInitByteRecord('):
            schema,_=json.JSONDecoder().raw_decode(code,code.index('{'))
        else:
            raise ValueError('Unsupported menu record '+name)
        if digest(schema)!=dep['byte_record_schema_sha256']:
            raise ValueError('Clang record schema mismatch '+name)
        binding=global_storage_binding(name)
        if binding!=dep['binding']: raise ValueError(name)
        if 'export function '+binding+'(' not in files[path]:
            files[path]+='''
export function %s() {
  return %s.reference ??= {
    __cReference: true,
    get value() { return %s; },
    set value(next) { %s = next; }
  };
}
''' % (binding,binding,name,name)
        if binding not in files[facade]:
            files[facade]+=f'\nexport {{ {binding} }} from "./{path.name}";\n'
        row['global_storage']=dict(binding=binding,abi=GLOBAL_STORAGE_ABI,original_type=row['original_type'],
                                   byte_record_schema_sha256=digest(schema),byte_record_native_layout=layout_contract(schema))
        exports.append(dict(name=name,**row['global_storage']))
    proof['storage_exports']=[e for e in proof['storage_exports'] if e['name'] not in contracts]+exports
    from browser_target_closure import active_exports
    with tempfile.TemporaryDirectory(dir=facade.parent) as directory:
        staged=Path(directory)/facade.name
        for path,text in files.items():
            (Path(directory)/path.name).write_bytes(text.encode())
        bindings=active_exports(staged)
        for name,dep in contracts.items():
            consumer=dict(dep,native_pointer_abi=proof['native_pointer_abi'])
            consumer['from']=OWNER
            error=storage_import_error(consumer,{OWNER:dict(manifest=proof,module=staged)},export_reader=lambda _:bindings)
            if error: raise ValueError((name,error))
    changed={p:s for p,s in files.items() if s!=p.read_text(encoding='utf8')}
    for text in changed.values():
        subprocess.run(['node','--input-type=module','--check'],input=text.encode(),check=True)
    if changed:
        changed[manifest]=json.dumps(proof,indent=2)+'\n'
        for path,text in changed.items():
            stage=path.with_suffix('.stage')
            stage.write_bytes(text.encode())
            stage.replace(path)
    print('Menu import contracts verified:',len(contracts),'changed files:',len(changed),flush=True)


if __name__=='__main__':
    from test_browser_entry import MODULES
    upgrade(MODULES)
