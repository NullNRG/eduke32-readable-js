"""Keep new class consumers on the factory that owns original global objects."""
import json
from pathlib import Path
import sys
from tempfile import TemporaryDirectory

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools'))
from browser_target_closure import emitted_owners


def write_unit(root, name, code, definitions, imports=()):
    module = root / (name + '.mjs')
    module.write_text(code, encoding='utf-8')
    module.with_suffix('.manifest.json').write_text(json.dumps({
        'source': name, 'definitions': definitions, 'imports': list(imports)
    }), encoding='utf-8')


def main():
    proof = {'source_header': 'clock.hpp', 'source_offset': 29,
             'semantic_sha256': '1' * 64,
             'prototype_factory_abi': 'source-header-record-factory/1'}
    factory = {'name': 'Clock', 'kind': 'CXXRecordDecl', 'status': 'source-first',
               'header_record_factory': True, 'odr_inline': proof}
    storage = {'name': 'clock', 'kind': 'VarDecl', 'status': 'source-first',
               'original_type': 'Clock'}
    with TemporaryDirectory(prefix='browser-header-owner-') as directory:
        root = Path(directory)
        for name in ('a.cpp', 'b.cpp'):
            write_unit(root, name, 'export function Clock() { return class Clock {}; }', [factory])
        assert 'Clock' in emitted_owners(root)[1]
        write_unit(root, 'c.cpp', 'export const clock = {};', [storage],
                   [{'name': 'Clock', 'from': 'b.cpp', 'header_record_proof': proof}])
        assert emitted_owners(root)[0]['Clock'] == 'b.cpp'
        write_unit(root, 'd.cpp', 'export const clock2 = {};', [{**storage, 'name':'clock2'}],
                   [{'name': 'Clock', 'from': 'a.cpp', 'header_record_proof': proof}])
        assert 'Clock' in emitted_owners(root)[1]
        write_unit(root, 'd.cpp', 'export const clock2 = {};', [{**storage, 'name':'clock2'}],
                   [{'name': 'Clock', 'from': 'b.cpp'}])
        assert 'Clock' in emitted_owners(root)[1]
    print('Verified shared original class selection and unresolved conflicting storage ownership.')


if __name__ == '__main__':
    main()
