"""Install compiler-proven zeroed LP64 pointer storage in an existing source owner."""
import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]


def replace(path, data):
    stage = path.with_suffix(path.suffix+'.storage-stage')
    stage.write_bytes(data)
    stage.replace(path)


def upgrade(manifest_path, name):
    profile = json.loads((ROOT/'tools/browser_classic_profile.json').read_text(encoding='utf-8'))
    module_root = (ROOT/profile['boot_module_root']).resolve()
    fresh = json.loads(manifest_path.read_text(encoding='utf-8'))
    assert fresh['toolchain']['abi_verified'] and fresh['blocked'] == 0 and not fresh['imports']
    source = fresh['source']
    owner = (module_root/(source+'.mjs')).resolve()
    assert owner.is_relative_to(module_root) and re.fullmatch(r'[A-Za-z_]\w*',name)
    manifest = owner.with_suffix('.manifest.json')
    old_manifest = manifest.read_bytes()
    old = json.loads(old_manifest)
    previous, = [item for item in old['definitions'] if item['name'] == name]
    candidate, = fresh['definitions']
    assert all(previous[key] == candidate[key] for key in ('name','source_name','kind','line','original_type','linkage','status'))
    assert candidate['kind'] == 'VarDecl' and candidate['linkage'] == 'internal' and not previous.get('object_storage')
    storage = candidate['object_storage']
    dims = storage['dimensions']
    assert storage['abi'] == 'source-pointer-array/1' and storage['stride'] == 8 and len(dims) > 1
    assert tuple(dims) == tuple(map(int,re.findall(r'\[(\d+)\]',candidate['original_type'])))

    original = ROOT/profile['prepared_source_root']/source
    declaration = original.read_text(encoding='utf-8').splitlines()[candidate['line']-1]
    assert re.fullmatch(r'\s*static [^;=]*\*\s*'+name+r'(\s*\[[^\]]+\]){'+str(len(dims))+r'}\s*;\s*',declaration)
    generated = manifest_path.with_name(manifest_path.name.removesuffix('.manifest.json')+'.mjs').read_bytes()
    assert re.search(rb'^export (?:const|let) '+name.encode()+rb' = cPointerNDArray\('+re.escape(json.dumps(dims).encode())+rb'\);\r?$',generated,re.M)
    assert not re.search(rb'^import\s',generated,re.M)

    text = owner.read_text(encoding='utf-8')
    exports = re.findall(r'^export \{([^}]+)\} from [\'"]\./([^\'"]+)[\'"];',text,re.M)
    leaf, = [filename for names,filename in exports if name in names.strip().split(', ')]
    original_owner = owner.parent/leaf
    old_module = original_owner.read_bytes()
    constructor = 'Array('+str(dims[-1])+').fill(null)'
    for dimension in reversed(dims[:-1]):
        constructor = f'Array.from({{ length: {dimension} }}, () => {constructor})'
    match, = re.finditer(rb'^export (const|let) '+name.encode()+rb' = '+re.escape(constructor.encode())+rb';\r?$',old_module,re.M)
    digest = hashlib.sha256(generated).hexdigest()
    shard = owner.parent/('_source_pointer_storage_'+digest[:16]+'.mjs')
    alias = ('__original_pointer_storage_'+digest[:16]).encode()
    carriage = b'\r' if match[0].endswith(b'\r') else b''
    import_line = b'import { '+name.encode()+b' as '+alias+b' } from "./'+shard.name.encode()+b'";'+carriage+b'\n'
    replacement = b'export '+match[1]+b' '+name.encode()+b' = '+alias+b';'+carriage
    new_module = import_line+old_module[:match.start()]+replacement+old_module[match.end():]
    assert not shard.exists()
    previous['object_storage'] = storage
    report = {'source':source,'symbol':name,'line':candidate['line'],'object_storage':storage,
              'old_initializer_sha256':hashlib.sha256(match[0]).hexdigest(),
              'new_initializer_sha256':digest,'compiler_runtime_input_sha256':fresh['compiler_runtime_input_sha256'],
              'owner_fragment':original_owner.relative_to(module_root).as_posix(),
              'storage_fragment':shard.relative_to(module_root).as_posix()}
    old.setdefault('storage_upgrades',[]).append(report)
    try:
        replace(shard,generated)
        replace(original_owner,new_module)
        for file in (shard,original_owner):
            subprocess.run(['node','--check',str(file)],check=True,capture_output=True)
        data=(json.dumps(old,indent=2)+'\n').encode()
        if b'\r\n' in old_manifest:data=data.replace(b'\n',b'\r\n')
        replace(manifest,data)
    except Exception:
        replace(original_owner,old_module)
        replace(manifest,old_manifest)
        shard.unlink(missing_ok=True)
        raise
    return report


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--manifest',type=Path,required=True)
    parser.add_argument('--name',required=True)
    parser.add_argument('--report',type=Path,required=True)
    args = parser.parse_args()
    args.report.write_text(json.dumps(upgrade(args.manifest,args.name),indent=2)+'\n',encoding='utf-8')
