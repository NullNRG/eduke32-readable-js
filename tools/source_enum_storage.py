"""Attest inferred C++ enum storage with the same Clang target and source."""
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tempfile

from source_scalar_types import scalar_info


def walk(node):
    yield node
    for child in node.get('inner', []):
        if child:
            yield from walk(child)


def file_scope(node):
    for child in node.get('inner', []):
        if child.get('kind') == 'LinkageSpecDecl':
            yield from file_scope(child)
        else:
            yield child


def type_name(node):
    typ = node.get('type', {})
    spelling = typ.get('desugaredQualType') or typ.get('qualType','')
    return re.sub(r'\b(?:const|volatile|enum|struct|class)\b|\[[0-9]*\]|[&*]', '', spelling).strip()


def array_record_name(row):
    if row.get('kind')!='VarDecl' or row.get('object_storage'):
        return None
    if row.get('status')!='source-first' and not row.get('reason','').startswith(
            ('unsupported global array element type ', 'global aggregate array requires verified storage shape:',
             'global aggregate methods require original static construction order:')):
        return None
    match=re.fullmatch(r'(?:const )?(?:(?:struct|class) )?([A-Za-z_]\w*)(?:\s*\[\s*\d+\s*\])+',row.get('original_type',''))
    return match[1] if match and scalar_info(match[1]) is None else None


def original_scope(roots):
    top = [decl for tree in roots if tree.get('kind') == 'TranslationUnitDecl' for decl in file_scope(tree)]
    records = {}
    variables = {}
    possible = {}
    for decl in top:
        name = decl.get('name')
        if not name:
            continue
        kind = decl.get('kind')
        if kind in ('CXXRecordDecl','RecordDecl') and decl.get('completeDefinition'):
            records[name] = {type_name(child) for child in decl.get('inner',[]) if child.get('kind')=='FieldDecl'}
        elif kind == 'VarDecl':
            variables.setdefault(name,set()).add(type_name(decl))
        elif (kind == 'EnumDecl' and not decl.get('fixedUnderlyingType')
              and any(child.get('kind')=='EnumConstantDecl' for child in decl.get('inner',[]))
              and re.fullmatch(r'[A-Za-z_]\w*',name)):
            possible[name] = decl
    identities = {name:set() for name in possible}
    if possible:
        for tree in roots:
            for node in walk(tree):
                name = node.get('name')
                if node.get('kind')=='EnumDecl' and name in identities:
                    identities[name].add(node.get('id'))
    enums = {name:decl for name,decl in possible.items() if len(identities[name])==1 and None not in identities[name]}
    return records,variables,enums


def attest(scope, blocked, original, root, frontend, flags, parse_ast, attempted):
    records, variable_types, enums = scope
    demand = set()
    variables = set()
    for row in blocked:
        array_record = array_record_name(row)
        if array_record:
            demand.add(array_record)
        if (row.get('kind')=='VarDecl' and row.get('status')=='source-first'
                and not row.get('global_storage',{}).get('byte_record_schema_sha256')
                and not row.get('private_storage',{}).get('byte_record')):
            emitted_record = re.fullmatch(r'(?:const )?(?:(?:struct|class) )?([A-Za-z_]\w*)',row.get('original_type',''))
            if emitted_record and emitted_record[1] in records:
                demand.add(emitted_record[1])
        reason = row.get('reason','')
        match = re.fullmatch(r'record field requires verified native storage: ([A-Za-z_]\w*)::[A-Za-z_]\w*',reason)
        if match:
            demand.add(match[1])
        aggregate = re.fullmatch(r'C aggregate list requires verified storage shape: '
                                 r'(?:(?:struct|class) )?([A-Za-z_]\w*)',reason)
        if row.get('kind')=='VarDecl' and aggregate:
            demand.add(aggregate[1])
        if match or reason.startswith(('private array storage requires verified owner ABI:',
                                       'global aggregate array requires verified storage shape:',
                                       'sizeof/alignof record layout:')):
            variables.update(row.get('source_references', []))
            demand.update(row.get('required_record_types', []))
            if reason.startswith('private array storage requires verified owner ABI:'):
                variables.add(reason.split(':',1)[1].strip())
    if not (demand or variables):
        return {}

    for name in variables:
        demand.update(variable_types.get(name, ()))
    fields = set()
    seen = set()
    while demand:
        name = demand.pop()
        if name in seen or name not in records:
            continue
        seen.add(name)
        fields.update(records[name])
        demand.update(records[name]-seen)
    selected = {name:enums[name] for name in sorted((enums.keys() & fields)-attempted)}
    if not selected:
        return {}
    attempted.update(selected)

    source_bytes = original.read_bytes()
    prefix = '__cxx_source_enum_storage_probe_'
    aliases = {prefix+str(index):name for index,name in enumerate(selected)}
    witnesses = ''.join(f'\nusing {alias} = __underlying_type(::{name});\n' for alias,name in aliases.items())
    with tempfile.TemporaryDirectory(prefix='source-enum-') as directory:
        directory = Path(directory)
        shadow = directory/'witness.cpp'
        shadow.write_bytes(source_bytes+witnesses.encode())
        overlay = directory/'overlay.json'
        overlay.write_text(json.dumps({'version':0,'use-external-names':False,'roots':[
            {'type':'file','name':original.as_posix(),'external-contents':shadow.as_posix()}]}),encoding='utf-8')
        command = [frontend,*flags,'-ivfsoverlay',str(overlay),'-Xclang','-ast-dump=json',
                   '-Xclang','-ast-dump-filter='+prefix,'-fsyntax-only',str(original)]
        response = subprocess.run(command,cwd=root,capture_output=True,text=True,encoding='utf-8',timeout=60)
    if response.returncode:
        return {'rejected':list(selected),'reason':'Clang underlying-type witness failed'}
    evidence = {}
    for node in parse_ast(response.stdout):
        name = aliases.get(node.get('name'))
        if not name or node.get('kind')!='TypeAliasDecl':
            continue
        typ = node.get('type', {})
        native = typ.get('desugaredQualType','')
        layout = scalar_info(native)
        if typ.get('qualType')!=f'__underlying_type(::{name})' or not layout or layout[0]!='integer' or layout[1]>8:
            continue
        proof = {'abi':'same-tu-clang-underlying-type/1','qualType':native,
                 'declaration_id':selected[name]['id'],'source_sha256':hashlib.sha256(source_bytes).hexdigest()}
        selected[name]['_source_enum_storage_type'] = proof
        evidence[name] = proof
    return {'proven':evidence}
