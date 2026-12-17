"""Install Clang-verified zero-initialized records in their existing source owner."""
import hashlib,json,re,subprocess,sys
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT/'tools'))
from browser_target_closure import active_exports
from source_scalar_types import scalar_info
from source_private_record_schema import private_record_schema_compatible
from upgrade_zero_pointer_nd_array import replace

def upgrade(manifest_path,target,report_path):
    fresh=json.loads(Path(manifest_path).read_text());target=Path(target).resolve();source=fresh['source']
    assert fresh['toolchain']['abi_verified'] and fresh['record_layout_extraction']['explicitly_required']
    assert not fresh['imports'] and fresh['blocked']==0
    owner=(target/(source+'.mjs')).resolve();assert owner.is_relative_to(target)
    mf=owner.with_suffix('.manifest.json');before=owner.read_bytes();before_mf=mf.read_bytes();old=json.loads(before_mf)
    candidate=Path(fresh['output']);generated=candidate.read_text();original=before.decode();replacements=[];proofs=[]
    sourcefile=ROOT/'factory-output/source-tree/eduke32-master'/source
    lines=sourcefile.read_text().splitlines()
    for row in fresh['definitions']:
        name=row['name'];assert re.fullmatch(r'[A-Za-z_]\w*',name)
        previous=[r for r in old['definitions'] if r['name']==name]
        assert len(previous)==1 and row['status']==previous[0]['status']=='source-first'
        assert row['kind']==previous[0]['kind']=='VarDecl' and row['linkage']==previous[0]['linkage']=='external'
        assert row['original_type']==previous[0]['original_type'] and row['line']==previous[0]['line']
        assert not previous[0].get('object_storage'),'Already upgraded'
        typ=re.fullmatch(r'(?:struct )?([A-Za-z_]\w*)(?:\[(\d+)\])?',row['original_type']);assert typ
        array=typ[2] is not None;count=int(typ[2]) if array else 1;assert 0<count<=1048576
        if array:
            assert re.fullmatch(r'\s*'+typ[1]+r'\s+'+name+r'\s*\[\s*'+str(count)+r'\s*\]\s*;\s*(?://.*)?',lines[row['line']-1]),'Original zero storage declaration differs'
            emitted=re.search(r'^export let '+name+r' = cByteRecordNDArray\((\{[^\n]+\}), \['+str(count)+r'\], \{\}, \[\]\);$',generated,re.M)
        else:
            assert re.fullmatch(r'\s*'+typ[1]+r'\s+'+name+r'\s*=\s*\{\s*0(?:\s*,\s*0)*\s*\}\s*;\s*(?://.*)?',lines[row['line']-1]),'Original record is not an all-zero initializer'
            emitted=re.search(r'^export let '+name+r' = cInitByteRecord\((\{[^\n]+\}), (\{[^\n]+\}), null, \{\}\);$',generated,re.M)
        assert emitted
        schema=json.loads(emitted[1]);assert not schema['union'] and not schema['overlaps'] and schema['align']==schema['arrayAlign']==1
        fields=schema['fields'];assert fields and all(set(v)=={'offset','size','native'} and v['size']==1 and v['native']=='Uint8Array' for v in fields.values())
        assert sorted(v['offset'] for v in fields.values())==list(range(schema['size']))
        if array:
            metadata=row['object_storage'];assert metadata['abi']=='source-byte-record-array/1' and metadata['dimensions']==[count] and metadata['stride']==schema['size']
            assert hashlib.sha256(json.dumps(schema,sort_keys=True).encode()).hexdigest()==metadata['schema_sha256']
            pattern=r'export let '+name+r' = Array\.from\(\{length:'+str(count)+r'\}, \(\) => cZeroAggregate\((\{[^\n]+\})\)\);'
        else:
            metadata=row['global_storage'];assert metadata['abi']=='source-global-cell/2'
            assert previous[0]['global_storage']['binding']==metadata['binding']
            assert hashlib.sha256(json.dumps(schema,sort_keys=True).encode()).hexdigest()==metadata['byte_record_schema_sha256']
            initializer=json.loads(emitted[2].replace('((0) & 255)','0'))
            assert initializer=={key:0 for key in fields}
            pattern=r'export let '+name+r' = cMarkAggregate\(\(('+re.escape(emitted[2])+r')\)\);'
        matches=list(re.finditer(pattern,original));assert len(matches)==1
        if array:assert json.loads(matches[0][1])=={'record':{key:{'scalar':'char'} for key in fields}},'Previous initializer is not the same all-zero byte-field record'
        alias='__cxx_source_storage_'+hashlib.sha256((source+'\0'+name).encode()).hexdigest()[:20]
        assert alias not in original
        replacements.append((matches[0][0],'export let '+name+' = '+alias+';',name,alias))
        proofs.append({'name':name,'original_type':row['original_type'],'source_line':row['line'],'schema':schema,'old_initializer_sha256':hashlib.sha256(matches[0][0].encode()).hexdigest()})
    assert set(active_exports(candidate))=={r['name'] for r in fresh['definitions']}|{r['binding'] for r in fresh.get('storage_exports',[])}
    digest=hashlib.sha256(generated.encode()).hexdigest();shard=owner.parent/('_source_storage_'+digest[:16]+'.mjs')
    assert not shard.exists()
    rendered=original
    for oldinit,newinit,name,alias in replacements:rendered=rendered.replace(oldinit,newinit,1)
    rendered='import { '+', '.join(name+' as '+alias for _,_,name,alias in replacements)+' } from '+json.dumps('./'+shard.name)+';\n'+rendered
    backup=ROOT/'work/storage-upgrade-backup'/hashlib.sha256(before).hexdigest()[:16];backup.mkdir(parents=True,exist_ok=True)
    (backup/owner.name).write_bytes(before);(backup/mf.name).write_bytes(before_mf)
    shard.write_bytes(generated.encode());staged=owner.with_suffix('.storage-candidate.mjs');staged.write_bytes(rendered.encode())
    try:
        subprocess.run(['node','--check',str(shard)],check=True,capture_output=True)
        subprocess.run(['node','--check',str(staged)],check=True,capture_output=True)
        assert owner.read_bytes()==before and mf.read_bytes()==before_mf
        byname={r['name']:r for r in fresh['definitions']}
        # Preserve existing address-cell metadata; only the array representation
        # and its verified storage contract change.
        for row in old['definitions']:
            if row['name'] in byname:
                current=byname[row['name']]
                if 'object_storage' in current:row['object_storage']=current['object_storage']
                if 'global_storage' in current:
                    row['global_storage']=current['global_storage']
                    old['storage_exports']=[r for r in old.get('storage_exports',[]) if r['name']!=row['name']]+[{'name':row['name'],**current['global_storage']}]
        report={'format':'verified-zero-byte-record-array-upgrade/1','source':source,
            'source_sha256':hashlib.sha256(sourcefile.read_bytes()).hexdigest(),'proofs':proofs,
            'storage_shard':shard.relative_to(target).as_posix(),'storage_shard_sha256':digest,
            'before_owner_sha256':hashlib.sha256(before).hexdigest(),'after_owner_sha256':hashlib.sha256(rendered.encode()).hexdigest(),
            'fresh_manifest_sha256':hashlib.sha256(Path(manifest_path).read_bytes()).hexdigest(),
            'source_globals_duplicated':False,'source_initializers_executed_once':True,'gameplay_verified':False}
        old.setdefault('storage_upgrades',[]).append(report)
        owner.write_bytes(rendered.encode());mf.write_text(json.dumps(old,indent=2)+'\n')
    except Exception:
        owner.write_bytes(before);mf.write_bytes(before_mf);shard.unlink(missing_ok=True);raise
    finally:staged.unlink(missing_ok=True)
    Path(report_path).write_text(json.dumps(report,indent=2)+'\n');return report


def scalar_initializer_values(source):
    """Read the already lowered, side-effect-free integer fields of a legacy record."""
    return json.loads(re.sub(rb'\b(?:i32|u32)\((-?\d+)\)',rb'\1',source))


def upgrade_private_scalar_storage(manifest_path, names, report_path):
    """Replace proven scalar-record storage in its existing original owner."""
    profile=json.loads((ROOT/'tools/browser_classic_profile.json').read_bytes())
    target=(ROOT/profile['boot_module_root']).resolve()
    fresh=json.loads(manifest_path.read_bytes())
    source=fresh['source']
    assert fresh['toolchain']['abi_verified'] and fresh['record_layout_extraction']['explicitly_required']
    assert len(names)==len(set(names)) and not fresh['imports']
    owner=(target/(source+'.mjs')).resolve()
    assert owner.is_relative_to(target)
    manifest=owner.with_suffix('.manifest.json')
    original_manifest=manifest.read_bytes()
    old=json.loads(original_manifest)
    selected=[row for row in fresh['definitions'] if row['name'] in names]
    current={row['name']:row for row in selected}
    assert len(current)==len(selected) and set(current)==set(names)
    assert all(row['status']=='source-first' and not row['source_references'] for row in selected)
    module=manifest_path.with_name(manifest_path.name.removesuffix('.manifest.json')+'.mjs')
    generated=module.read_bytes()
    compiler_module_digest=hashlib.sha256(generated).hexdigest()
    assert compiler_module_digest==fresh['emitted_module_sha256']
    assert not re.search(rb'^import\s',generated,re.M)
    first_definition=re.search(rb'^// C/C\+\+ source:',generated,re.M)
    assert first_definition
    payload=[generated[:first_definition.start()]]
    declarations=(ROOT/profile['prepared_source_root']/source).read_text(encoding='utf-8').splitlines()
    original_owner=owner.read_bytes()
    facades=re.findall(r'^export \{([^}]+)\} from [\'"]\./([^\'"]+)[\'"];',original_owner.decode(),re.M)
    originals={}
    rewritten={}
    witnesses=[]
    new_bindings={}
    for name in names:
        assert re.fullmatch(r'[A-Za-z_]\w*',name)
        row=current[name]
        previous,=[item for item in old['definitions'] if item['name']==name]
        assert all(row[key]==previous[key] for key in ('source_name','kind','line','linkage','original_type','status'))
        assert row['kind']=='VarDecl' and row['linkage']=='internal'
        storage=row.get('object_storage')
        dims=storage['dimensions'] if storage else []
        implicit_zero=False
        if dims:
            assert not previous.get('object_storage') and storage['abi']=='source-byte-record-array/1'
            assert tuple(dims)==tuple(map(int,re.findall(r'\[(\d+)\]',row['original_type'])))
            assert re.fullmatch(r'\s*static [^;=]+\b'+name+r'(\s*\[[^\]]+\]){'+str(len(dims))+r'}\s*;\s*',declarations[row['line']-1])
            shape_spec=rb'cByteRecordNDArray\((\{[^\r\n]+\}), '+re.escape(json.dumps(dims).encode())+rb', \{\}, cStaticInitializerValues\(\[\]\)\)'
        else:
            assert not previous.get('private_storage')
            storage=row['private_storage']
            declaration=declarations[row['line']-1]
            implicit_zero=bool(re.fullmatch(r'\s*static [\w ]+\b'+name+r'\s*;\s*',declaration))
            if implicit_zero:
                shape_spec=rb'cZeroAggregate\(\{"byteRecord": (\{[^\r\n]+\})\}, \{\}\)'
            else:
                assert re.fullmatch(r'\s*static [\w ]+\b'+name+r'\s*=\s*\{[^;{}]*\}\s*;\s*',declaration)
                shape_spec=rb'cInitByteRecord\((\{[^\r\n]+\}), cStaticInitializerValues\((\{[^\r\n]+\})\), null, \{\}\)'
        init,=re.finditer(rb'^// C/C\+\+ source: '+re.escape(f'{source}:{row["line"]}'.encode())+
                         rb'\r?\nexport (?:let|const) '+name.encode()+rb' = '+shape_spec+rb';\r?$',generated,re.M)
        schema=json.loads(init[1])
        assert not schema['union'] and 'prototype' not in schema and schema['fields']
        assert private_record_schema_compatible(schema)
        leaf_name,=[filename for exports,filename in facades if name in exports.strip().split(', ')]
        leaf=(owner.parent/leaf_name).resolve()
        assert leaf.is_relative_to(target)
        if leaf not in originals:
            originals[leaf]=leaf.read_bytes()
        data=rewritten.get(leaf,originals[leaf])
        var_prefix=rb'^export (let|const) '+name.encode()+rb' = '
        if dims:
            assert schema['size']==storage['stride'] and hashlib.sha256(json.dumps(schema,sort_keys=True).encode()).hexdigest()==storage['schema_sha256']
            prefix=''.join(f'Array.from({{length:{length}}}, () => ' for length in dims)
            match,=re.finditer(var_prefix+re.escape(prefix.encode())+rb'cZeroAggregate\((\{[^\r\n]+\})\)'
                              +re.escape(b')'*len(dims))+rb';\r?$',data,re.M)
            old_shape=json.loads(match[2])
            assert set(old_shape)=={'record'} and set(old_shape['record'])==set(schema['fields'])
            for field,shape in old_shape['record'].items():
                native_field=schema['fields'][field]
                if set(shape)=={'byteRecord'}:
                    assert shape['byteRecord']==native_field['byteRecord']
                else:
                    assert set(shape)=={'scalar'}
                    original_type=shape['scalar']
                    info=scalar_info(original_type)
                    assert original_type=='enum' or (info and info[1]==native_field['size'])
                    assert bool(native_field.get('boolean'))==(original_type in ('bool','_Bool'))
            previous['object_storage']=storage
        else:
            from source_ast_to_js import PRIVATE_STORAGE_ABI, private_address_binding, private_storage_binding
            binding=private_storage_binding(source,name)
            assert storage=={'abi':PRIVATE_STORAGE_ABI,'binding':binding,'owner_source':source,
                             'original_type':row['original_type'],'byte_record':schema}
            if implicit_zero:
                original_type=re.fullmatch(r'(?:struct )?([A-Za-z_]\w*)',row['original_type'])
                assert original_type
                factory=original_type[1].encode()
                match,=re.finditer(var_prefix+rb'new \('+factory+rb'\(\)\)\(\);\r?$',data,re.M)
                legacy_factory,=re.findall(
                    rb'^export function '+factory+rb'\(\) \{\r?\n  return '+factory+
                    rb'\.type \|\| \('+factory+rb'\.type = class '+factory+
                    rb'__implementation \{\r?\n  constructor\(\) \{\r?\n'
                    rb'((?:    this\.[A-Za-z_]\w* = undefined;\r?\n)+)  \}\r?\n\}\);\r?\n\}',
                    data,re.M)
                fields=re.findall(rb'this\.([A-Za-z_]\w*) = undefined;',legacy_factory)
                assert len(fields)==len(schema['fields']) and {field.decode() for field in fields}==set(schema['fields'])
            else:
                match,=re.finditer(var_prefix+rb'cMarkAggregate\(\((\{[^\r\n]+\})\)\);\r?$',data,re.M)
                values=scalar_initializer_values(match[2])
                assert values==scalar_initializer_values(init[2]) and set(values)==set(schema['fields'])
            existing,=re.findall(rb'^function (__cxx_static_address_[0-9a-f]+)\(\) \{\r?\n'
                                 rb'  return \1\.reference \|\| \(\1\.reference = \{\r?\n'
                                 rb'    __cReference: true,\r?\n    get value\(\) \{ return '
                                 +name.encode()+rb'; \},',data,re.M)
            assert existing.decode()==private_address_binding(source,name)
            assert binding.encode() not in original_owner and binding.encode() not in data
            new_bindings.setdefault(leaf,[]).append((existing.decode(),binding))
            previous['private_storage']=storage
            old.setdefault('private_storage_exports',[]).append({'name':name,**storage})
        alias='__original_zero_record_'+hashlib.sha256(name.encode()).hexdigest()[:20]
        assert alias.encode() not in data
        carriage=b'\r' if match[0].endswith(b'\r') else b''
        imported=f'import {{ {name} as {alias} }} from "./__SOURCE_ZERO_RECORD_SHARD__";'.encode()+carriage+b'\n'
        new_decl=b'export '+match[1]+b' '+name.encode()+b' = '+alias.encode()+b';'+carriage
        rewritten[leaf]=imported+data[:match.start()]+new_decl+data[match.end():]
        storage_key='object_storage' if dims else 'private_storage'
        witnesses.append({'symbol':name,'line':row['line'],storage_key:storage,
                          'old_initializer_sha256':hashlib.sha256(match[0]).hexdigest()})
        payload.append(init[0]+b'\n')

    selected_code=b''.join(payload)
    digest=hashlib.sha256(selected_code).hexdigest()
    shard=owner.parent/('_source_zero_record_storage_'+digest[:16]+'.mjs')
    assert not shard.exists()
    updated_owner=original_owner
    for leaf,data in rewritten.items():
        rewritten[leaf]=data=data.replace(b'__SOURCE_ZERO_RECORD_SHARD__',shard.name.encode())
        fragment,=[entry for entry in old['module_fragments']
                   if entry['module']==leaf.relative_to(target).as_posix()]
        assert fragment['sha256']==hashlib.sha256(originals[leaf]).hexdigest()
        if leaf in new_bindings:
            newline=b'\r\n' if b'\r\n' in data else b'\n'
            factories=newline.join(f'export function {binding}() {{ return {local}(); }}'.encode()
                                    for local,binding in new_bindings[leaf])
            rewritten[leaf]=data=data+newline+factories+newline
            bindings=[binding for _,binding in new_bindings[leaf]]
            for key in ('exports','reexports'):
                fragment[key]=[*fragment.get(key,[]),*bindings]
            updated_owner+=newline+f'export {{ {", ".join(bindings)} }} from "./{leaf.name}";'.encode()+newline
        fragment['sha256']=hashlib.sha256(data).hexdigest()
    record_key='records' if new_bindings else 'arrays'
    report={'source':source,'compiler_runtime_input_sha256':fresh['compiler_runtime_input_sha256'],
            'compiler_module_sha256':compiler_module_digest,
            'storage_fragment':shard.relative_to(target).as_posix(),'storage_fragment_sha256':digest,
            record_key:witnesses,'source_initializers_executed_once':True}
    old.setdefault('storage_upgrades',[]).append(report)
    bytes_manifest=(json.dumps(old,indent=2)+'\n').encode()
    if b'\r\n' in original_manifest:
        bytes_manifest=bytes_manifest.replace(b'\n',b'\r\n')
    try:
        replace(shard,selected_code)
        assert set(active_exports(shard))==set(names)
        for path,data in rewritten.items():
            replace(path,data)
        for path in (shard,*rewritten):
            subprocess.run(['node','--check',str(path)],check=True,capture_output=True)
        if updated_owner!=original_owner:
            from source_first_global_link import storage_import_error
            replace(owner,updated_owner)
            subprocess.run(['node','--check',str(owner)],check=True,capture_output=True)
            providers={source:{'manifest':old,'module':owner}}
            for witness in witnesses:
                if 'private_storage' not in witness:
                    continue
                dependency={**witness['private_storage'],'name':witness['symbol'],'from':source,
                            'consumer_source':source,'native_pointer_abi':fresh['native_pointer_abi']}
                assert storage_import_error(dependency,providers,export_reader=active_exports) is None
                foreign={**dependency,'consumer_source':'other.cpp'}
                assert storage_import_error(foreign,providers,export_reader=active_exports)=='private storage cannot cross original translation-unit ownership'
        replace(manifest,bytes_manifest)
    except Exception:
        for path,data in originals.items():
            replace(path,data)
        if updated_owner!=original_owner:
            replace(owner,original_owner)
        replace(manifest,original_manifest)
        shard.unlink(missing_ok=True)
        raise
    report_path.write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
    return report


if __name__=='__main__':
    import argparse
    p=argparse.ArgumentParser();p.add_argument('--manifest',type=Path,required=True);p.add_argument('--report',type=Path,required=True)
    p.add_argument('--name',action='append',help='Select a private original scalar record in the active browser profile');a=p.parse_args()
    info=upgrade_private_scalar_storage(a.manifest,a.name,a.report) if a.name else upgrade(a.manifest,ROOT/'factory-output/source-first/oct20-engine-preinit-browser',a.report)
    print(json.dumps(info,indent=2))
