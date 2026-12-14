"""Expose existing private address factories after exact fresh-source comparison.

No global, initializer or original function is replaced or reexecuted. This is
an ABI export upgrade for saved source modules, not a recovered definition.
"""
import argparse,hashlib,json,re,subprocess
from pathlib import Path
from browser_target_closure import active_exports
from source_runtime_helpers import embedded as embedded_runtime
from source_ast_to_js import PRIVATE_STORAGE_ABI,private_storage_binding,private_address_binding
from source_private_record_schema import private_record_schema_compatible
from source_scalar_helpers import OPERATIONS, declaration, legacy_declaration

def normalized(text):
    # Some historical modules were saved with doubled Windows newlines.
    # Keep nonempty lines byte-for-byte; never strip spaces from string data.
    return '\n'.join(line for line in text.splitlines() if line.strip())

# Each pair identifies exact compiler-emitted constructor blocks. The reviewed
# transition added reference fields, overlapping pointer encoding, and borrowed
# class projections. The private schema gate excludes all three features and
# still restricts allocation to the same 1 MiB bound. Scalar, pointer, nested
# records and prototype installation follow identical code in these versions.
PRIVATE_RECORD_CONSTRUCTOR_REVISIONS={
    ('96ae891a4e1159399f4236519d3c27cb213e60e009d6762740e732f820564dbe',
     'ba5d798753c294f33095163c22d69572482597e5ea691d84f046afae791abdc4'),
    # This later pair adds a standalone pointer-array constructor and borrowed
    # class projections. Neither changes construction of an eligible record.
    ('b98a365b235bcd2f543736cc2c20a6b26f9e11c9dc58e43a487aab295904cf13',
     '926be90b4f2e75a88316da4c8327ad79709bdc8720814e9af2d313d168831534'),
}

def verified_record_runtime(existing,generated,helpers):
    """Require the same byte ABI, with exact proof for the known revision pair."""
    prefix, start, end='const cPointerArray =','const cByteArrayMember =','const cByteRecordArrayStorage ='
    registry=helpers[:helpers.index(prefix)].strip()
    constructor=helpers[helpers.index(start):helpers.index(end)].strip()
    zero=helpers[helpers.index('function cZeroAggregate('):].strip()
    if any(block not in generated for block in (registry,constructor,zero)) or registry not in existing:
        return None
    if constructor in existing and zero in existing:
        return 'identical'
    marker='function cZeroAggregate(schema, prototypes={}) {'
    if not zero.startswith(marker) or not zero.endswith('\n}'):
        return None
    legacy_zero=zero.replace(marker,'const cZeroAggregate = (schema, prototypes={}) => {',1)+';'
    if zero not in existing and legacy_zero not in existing:
        return None
    # Reject unknown edits to either constructor, even when layout matches.
    match=re.findall(r'^const cByteArrayMember = .*?(?=^const cByteRecordArrayStorage =)',
                     existing,re.S|re.M)
    if len(match)!=1:
        return None
    pair=(hashlib.sha256(match[0].strip().encode()).hexdigest(),
          hashlib.sha256(constructor.encode()).hexdigest())
    if pair[0]==pair[1] or pair in PRIVATE_RECORD_CONSTRUCTOR_REVISIONS:
        return 'verified-compatible-revision'
    return None

def expose(manifest_path,target,names,report_path):
    manifest_path=Path(manifest_path);target=Path(target).resolve()
    fresh=json.loads(manifest_path.read_text());source=fresh['source']
    module=(target/(source+'.mjs')).resolve();mf=module.with_suffix('.manifest.json')
    if not module.is_relative_to(target):raise ValueError('Source owner escapes target')
    before=module.read_bytes();before_mf=mf.read_bytes();owner=json.loads(before_mf)
    candidate=Path(fresh['output'])
    if not candidate.is_absolute():candidate=Path.cwd()/candidate
    generated=normalized(candidate.read_text())
    if owner.get('source')!=source or fresh.get('imports'):raise ValueError('Not an independent original owner declaration')
    originals={module:before};additions={};fragments={};proofs=[]
    available=active_exports(module)
    for name in names:
        if not re.fullmatch(r'[A-Za-z_$][\w$]*',name):raise ValueError('Invalid source binding')
        rows=[r for r in fresh['definitions'] if r['name']==name and r['status']=='source-first']
        old_rows=[r for r in owner['definitions'] if r['name']==name and r['status']=='source-first']
        if len(rows)!=1 or len(old_rows)!=1:raise ValueError('Original definition is not unique')
        row=rows[0];old=old_rows[0];contract=row.get('private_storage',{})
        binding=private_storage_binding(source,name)
        address=private_address_binding(source,name)
        if (row.get('kind')!='VarDecl' or row.get('linkage')!='internal' or old.get('linkage')!='internal'
                or old.get('original_type')!=row.get('original_type') or old.get('line')!=row.get('line')
                or contract.get('abi')!=PRIVATE_STORAGE_ABI
                or contract.get('binding')!=binding or contract.get('owner_source')!=source):
            raise ValueError('Private original storage contract unproven')
        if old.get('private_storage'):raise ValueError('Storage already exposed')
        if name not in available or binding in available:raise ValueError('Original active export differs: '+name)
        providers=[f for f in owner.get('module_fragments',[]) if name in f.get('reexports',f.get('exports',[]))]
        if len(providers)>1:raise ValueError('Original fragment is not unique: '+name)
        implementation=module
        if providers:
            fragment=providers[0]
            implementation=(target/fragment['module']).resolve()
            if (implementation==module or implementation.parent!=module.parent
                    or fragment.get('original_source')!=source or name not in active_exports(implementation)):
                raise ValueError('Original fragment ownership differs: '+name)
            if implementation not in originals:
                data=implementation.read_bytes()
                if hashlib.sha256(data).hexdigest()!=fragment.get('sha256'):
                    raise ValueError('Original fragment bytes differ: '+name)
                originals[implementation]=data
            fragments[implementation]=fragment
        existing=normalized(originals[implementation].decode('utf-8'))
        # The compiler emits this declaration and its lazy factory together.
        pattern=r'export (?:let|const) '+re.escape(name)+r' = [^\n]+;\nfunction '+re.escape(address)+r'\(\) \{\n.*?\n\}'
        matches=re.findall(pattern,generated,re.S)
        if len(matches)!=1:raise ValueError('Fresh declaration/factory shape unproven')
        original=matches[0]
        if existing.count(original)!=1:raise ValueError('Fresh original initializer/address factory differs: '+name)
        runtime_proof=None
        if contract.get('byte_record'):
            if not private_record_schema_compatible(contract['byte_record']):
                raise ValueError('Unsupported private record storage schema: '+name)
            helpers=normalized(embedded_runtime(Path(__file__).parent/'source_aggregate_runtime.mjs'))
            runtime_proof=verified_record_runtime(existing,generated,helpers)
            if not runtime_proof:
                raise ValueError('Original record storage runtime differs: '+name)
        # Verify the scalar narrowing helper too, when the factory uses one.
        for helper in ('i32','u32','i64','u64','f32'):
            if re.search(r'\b'+helper+r'\(',matches[0]):
                if helper in OPERATIONS:
                    # Hoisted functions and the exact historical arrow helper
                    # implement the same operation. Verify complete top-level
                    # lines; substring presence could accept a changed helper.
                    allowed={declaration(helper),legacy_declaration(helper)}
                    fresh_lines=[line for line in generated.splitlines() if line in allowed]
                    owner_lines=[line for line in existing.splitlines() if line in allowed]
                    bindings=r'^(?:function '+helper+r'\(|const '+helper+r'\s*=)'
                    if (len(fresh_lines)!=1 or len(owner_lines)!=1 or
                            len(re.findall(bindings,generated,re.M))!=1 or
                            len(re.findall(bindings,existing,re.M))!=1):
                        raise ValueError('Scalar storage helper differs: '+helper)
                else:
                    helpers=re.findall(r'^const '+helper+r' = [^\n]+;',generated,re.M)
                    if len(helpers)!=1 or existing.count(helpers[0])!=1:
                        raise ValueError('Scalar storage helper differs: '+helper)
        if re.search(r'export\s+(?:function\s+'+re.escape(binding)+r'\b|\{[^}]*\b'+re.escape(binding)+r'\b)',existing):
            raise ValueError('Storage already exported')
        old['private_storage']=contract
        owner.setdefault('private_storage_exports',[]).append({'name':name,**contract})
        wrapper='export function '+binding+'() { return '+address+'(); }'
        if generated.count(wrapper)!=1:raise ValueError('Fresh address forwarder differs')
        additions.setdefault(implementation,[]).append((binding,wrapper))
        proof={'name':name,'binding':binding,
               'declaration_and_factory_sha256':hashlib.sha256(original.encode()).hexdigest(),
               'implementation':implementation.relative_to(target).as_posix()}
        if runtime_proof:
            proof['record_runtime_verification']=runtime_proof
        proofs.append(proof)
    replacements={module:before};facade_reexports=[]
    for implementation,exports in additions.items():
        rendered=originals[implementation]+b'\n// Verified same-original-unit fragment storage exports.\n'
        rendered+=('\n'.join(wrapper for _,wrapper in exports)+'\n').encode()
        replacements[implementation]=rendered
        if implementation in fragments:
            fragment=fragments[implementation]
            bindings=[binding for binding,_ in exports]
            fragment['sha256']=hashlib.sha256(rendered).hexdigest()
            declared=fragment.get('exports',[])
            forwarded=fragment.get('reexports',declared)
            fragment['exports']=[*declared,*bindings]
            fragment['reexports']=[*forwarded,*bindings]
            reexports='export { '+', '.join(bindings)+' } from "./'+implementation.name+'";'
            facade_reexports.append(reexports)
    if facade_reexports:
        replacements[module]+=('\n'+'\n'.join(facade_reexports)+'\n').encode()
    for path,data in replacements.items():
        temp=path.with_suffix('.candidate.mjs');temp.write_bytes(data)
        try:subprocess.run(['node','--check',str(temp)],check=True,capture_output=True)
        finally:temp.unlink(missing_ok=True)
    backup=target.parent/'private-storage-backup'/hashlib.sha256(before).hexdigest()[:16]
    backup.mkdir(parents=True,exist_ok=True)
    for path,data in originals.items():(backup/path.name).write_bytes(data)
    (backup/mf.name).write_bytes(before_mf)
    if mf.read_bytes()!=before_mf or any(path.read_bytes()!=data for path,data in originals.items()):
        raise RuntimeError('Original owner changed during upgrade')
    report={'format':'verified-private-storage-export/1','source':source,'proofs':proofs,
        'original_bytes_retained':len(before),'original_definitions_recovered':0,'global_initializers_changed':False,
        'fresh_manifest_sha256':hashlib.sha256(manifest_path.read_bytes()).hexdigest(),
        'before_module_sha256':hashlib.sha256(before).hexdigest(),
        'after_module_sha256':hashlib.sha256(replacements[module]).hexdigest(),
        'gameplay_verified':False}
    owner.setdefault('private_storage_upgrades',[]).append(report)
    try:
        for path,data in replacements.items():path.write_bytes(data)
        if not {binding for exports in additions.values() for binding,_ in exports}<=active_exports(module):
            raise RuntimeError('Original address exports are missing from the active facade')
        mf.write_text(json.dumps(owner,indent=2)+'\n')
    except Exception:
        for path,data in originals.items():path.write_bytes(data)
        mf.write_bytes(before_mf);raise
    report_path=Path(report_path);report_path.parent.mkdir(parents=True,exist_ok=True)
    report_path.write_text(json.dumps(report,indent=2)+'\n')
    return report

if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--manifest',type=Path,required=True)
    parser.add_argument('--target',type=Path,required=True);parser.add_argument('--names',nargs='+',required=True)
    parser.add_argument('--report',type=Path,required=True);a=parser.parse_args()
    print(json.dumps(expose(a.manifest,a.target,a.names,a.report),indent=2))
