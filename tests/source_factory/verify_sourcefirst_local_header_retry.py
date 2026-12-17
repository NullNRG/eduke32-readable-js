"""Header provider omission is authorized by an exact rejected Clang witness."""
import copy
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'work'))
from recover_boot_reachable import recover_local_header_symbols


def main():
    proof = {'source_header': 'record.hpp', 'source_offset': 30,
             'enclosing_record': 'Record<int>', 'type': 'Record<int>',
             'semantic_sha256': '1' * 64,
             'prototype_factory_abi': 'source-header-record-factory/1'}
    actual = {**proof, 'semantic_sha256': '2' * 64}
    name, owner, source = 'Record_int', 'provider.cpp', 'consumer.cpp'
    factory = {'name': name, 'kind': 'CXXRecordDecl', 'status': 'source-first',
               'header_record_factory': True, 'odr_inline': actual}
    dependency = {'name': name, 'from': owner, 'header_record_proof': proof}
    catalog = {'source': source, 'module_written': False, 'link_verified': False,
               'candidate_definitions': [
                   {'name':'root', 'source_name':'root', 'status':'source-first',
                    'external_reference_imports':[dependency]}],
               'affected_definitions':['root'],
               'rejected_imports': [{'name':name, 'provider':owner, 'dependency':dependency,
                                     'category':'storage-or-reference-abi'}]}
    symbols = {name:owner, 'data':'globals.cpp'}
    with TemporaryDirectory(prefix='source-local-header-') as directory:
        root = Path(directory)
        (root/(owner+'.mjs')).write_text(f'export function {name}() {{ return class Record {{}}; }}')
        manifest = root/(owner+'.manifest.json')
        manifest.write_text(json.dumps({'source':owner,'definitions':[factory]}))
        assert recover_local_header_symbols(catalog,source,{'root'},symbols,root) == ({'data':'globals.cpp'},[name])
        def fails(catalog_, requested={'root'}, symbols_=symbols):
            try:
                recover_local_header_symbols(catalog_,source,requested,symbols_,root)
            except ValueError:
                return
            raise AssertionError('Invalid or stale evidence unexpectedly admitted a local retry')
        fails(catalog, {'other'})
        fails(catalog, symbols_={name:'different.cpp', 'data':'globals.cpp'})
        fails({**catalog,'module_written':True})
        altered=copy.deepcopy(catalog)
        altered['rejected_imports'][0]['dependency']['header_record_proof']['source_offset'] += 1
        fails(altered)
        manifest.write_text(json.dumps({'source':owner,'definitions':[{**factory,'odr_inline':proof}]}))
        fails(catalog)
        manifest.write_text(json.dumps({'source':owner,'definitions':[factory]}))
        (root/(source+'.mjs')).write_text(f'export function {name}() {{ return class Other {{}}; }}')
        fails(catalog)
    print('Verified exact incompatible original local header retry and rejection of stale/conflicting evidence.')


if __name__ == '__main__':
    main()
