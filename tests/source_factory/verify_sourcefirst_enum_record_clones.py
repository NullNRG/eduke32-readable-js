"""Equivalent filtered Clang records must retain their owned enum field proof."""
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools'))
from source_byte_records import recover_byte_records


def record(identity, alias):
    return {
        'kind': 'CXXRecordDecl', 'id': identity, 'name': 'State', 'tagUsed': 'struct',
        'completeDefinition': True, 'loc': {'offset': 7, 'file': 'sample.cpp'},
        'definitionData': {'isStandardLayout': True, 'isTriviallyCopyable': True,
                           'isAggregate': True, 'defaultCtor': {'trivial': True},
                           'dtor': {'trivial': True}},
        'inner': [{'kind': 'FieldDecl', 'id': identity + '-field', 'name': 'dir',
                   'type': {'qualType': 'Direction', 'desugaredQualType': 'enum Direction',
                            'typeAliasDeclId': alias}}]
    }


enum = {'kind': 'EnumDecl', 'id': 'tag', 'inner': [
    {'kind': 'EnumConstantDecl', 'type': {'qualType': 'Direction'}, 'inner': [
        {'kind': 'ConstantExpr', 'type': {'qualType': 'unsigned int'}}]}]}
typedef = {'kind': 'TypedefDecl', 'id': 'owned', 'name': 'Direction',
           'type': {'qualType': 'enum Direction'}, 'inner': [
               {'kind': 'EnumType', 'isTagOwned': True, 'decl': {'id': 'tag'}}]}
layout = {'State': {'align': 4, 'size': 4, 'fields': [{'declaration': 'Direction dir', 'offset': 0}]}}
with TemporaryDirectory() as directory:
    root = Path(directory)
    (root / 'sample.cpp').write_text('struct State { Direction dir; };')
    for first, second in [('a', 'b'), ('b', 'a')]:
        filtered = record(first, 'unresolved')
        complete = record(second, 'owned')
        for views in (False, True):
            def recover(nodes):
                return recover_byte_records(nodes, layout, {'Direction': 'enum Direction'},
                                            source_root=root, compile_as_cpp=True, storage_views=views)
            result = recover([filtered, complete, typedef, enum])
            assert result['State']['byte_schema']['fields']['dir']['native'] == 'Uint32Array'
            partial = recover([filtered, typedef, enum])
            assert 'dir' not in partial.get('State', {}).get('byte_schema', {}).get('fields', {})
print('PASS owned enum proof across filtered record IDs and storage projections')
