"""Transactionally recover a source-call SCC without publishing unresolved fragments.

The first source may defer ordinary functions listed in a historical original
Clang manifest. Subsequent sources see its actual staged exports, including
Clang-selected C++ overload identities. The canonical graph is unchanged until
all real exports, import ABIs and storage ownership are rechecked.
"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/'tools'))
import recover_browser_component as component
import install_verified_fragment
from browser_target_closure import active_exports, emitted_owners, build
from source_first_global_link import storage_import_error, exported_names
from source_fragment_storage import audit as audit_storage


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


def create_catalog(paths, root):
    documents=[read_json(path) for path in paths]
    for doc in documents:
        source=doc['source']
        if not (root/source).is_file():raise ValueError('Unknown original source '+source)
    return documents


def validate_graph(root, allowed_ambiguous=None):
    units={}
    for path in root.rglob('*.manifest.json'):
        doc=read_json(path)
        source=doc.get('source')
        if not source and doc.get('format')=='browser-host-provider/1':
            source=path.relative_to(root).as_posix().removesuffix('.manifest.json')
        if source:units[source]={'manifest':doc,'module':root/(source+'.mjs')}
    _,ambiguous,_=emitted_owners(root)
    introduced={name:owners for name,owners in ambiguous.items() if (allowed_ambiguous or {}).get(name)!=owners}
    if introduced:raise ValueError('New or changed ambiguous SCC ownership: '+str(introduced))
    cache={}
    def exports(path):
        path=path.resolve()
        if path not in cache:cache[path]=exported_names(path)
        return cache[path]
    for source,unit in units.items():
        doc=unit['manifest']
        for dep in [*doc.get('imports',[]),*(d for f in doc.get('module_fragments',[]) for d in f.get('imports',[]))]:
            if dep['name'] in ambiguous:
                raise ValueError('SCC import selects ambiguous original owner '+dep['name'])
            provider=units.get(dep['from'])
            if not provider or dep.get('binding',dep['name']) not in exports(provider['module']):
                raise ValueError('Unresolved SCC import '+source+': '+str(dep))
            error=storage_import_error(dep,units,export_reader=exports)
            if error:raise ValueError('SCC ABI rejected '+source+': '+error)
    conflicts=audit_storage(root)
    if conflicts:raise ValueError('SCC duplicated storage: '+str(conflicts))


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--unit',action='append',required=True,help='source.cpp=comma-separated roots; ordered by callable availability')
    parser.add_argument('--defer',action='append',default=[],help='function=source.cpp ordinary candidate; only first unit may defer')
    parser.add_argument('--declaration-manifest',type=Path,action='append',default=[],help='prior manifest of original lowerable function declarations')
    parser.add_argument('--query-limit',type=int,default=18)
    parser.add_argument('--report',type=Path,default=component.BASE/'reports/scc-transaction.json')
    args=parser.parse_args()
    requested=[value.split('=',1) for value in args.unit]
    if len(requested)<2 or len({source for source,_ in requested})!=len(requested):
        parser.error('at least two distinct ordered translation units required')
    prospective=dict(value.split('=',1) for value in args.defer)
    if not prospective:parser.error('at least one ordinary deferred function required')
    if any(owner not in {source for source,_ in requested[1:]} for owner in prospective.values()):
        parser.error('deferred provider must be a subsequent original source')
    out=component.OUT
    with (component.component_lock(),
          tempfile.TemporaryDirectory(dir=out.parent,prefix='quarantine-scc-build-') as temporary,
          tempfile.TemporaryDirectory(dir=out.parent,prefix='quarantine-scc-provider-') as provider_directory):
        base=Path(temporary);target=Path(provider_directory);shutil.copytree(out,target,dirs_exist_ok=True)
        # Historical, unreferenced template ambiguities are retained exactly;
        # no new ambiguity or ambiguous import is permitted by this transaction.
        _,baseline_ambiguous,_=emitted_owners(out)
        validate_graph(out, baseline_ambiguous)
        # The canonical provider tree is untouched until all functions exist.
        provider_index=read_json(out/'browser-combined-symbol-owners.json')
        proof_docs=create_catalog(args.declaration_manifest,component.SOURCE)
        names={name for name in prospective}
        filtered=[]
        for doc in proof_docs:
            rows=[row for row in doc['definitions'] if row.get('name') in names and prospective[row['name']]==doc['source']]
            if rows:filtered.append({'source':doc['source'],'definitions':rows})
        catalog=base/'deferred.json';catalog.write_text(json.dumps(filtered))
        for name,owner in prospective.items():
            if name in provider_index:raise ValueError('Deferred symbol already owned '+name)
            provider_index[name]=owner
        touched=set()
        for i,(source,roots) in enumerate(requested):
            owner=target/(source+'.mjs');owner_doc=owner.with_suffix('.manifest.json')
            if not owner.is_file() or not owner_doc.is_file():raise ValueError('SCC source lacks a canonical facade '+source)
            # Source-specific private cells and header factories are retained by the normal fragment compiler.
            index=base/f'providers-{i}.json';index.write_text(json.dumps(provider_index))
            emitted=base/f'candidate-{i}'
            command=[sys.executable,str(ROOT/'tools/source_ast_to_js.py'),'--root',str(component.SOURCE),
                '--source',source,'--compile-commands',str(component.COMMANDS),'--out-dir',str(emitted),
                '--dependency-closure','--header-dependency-closure','--enum-closure','--require-record-layouts',
                '--dependency-query-limit',str(args.query_limit),'--project-symbols',str(index),'--import-root',str(target),
                '--ast-cache-dir',str(component.CACHE),'--filter',roots,'--exact-filter']
            if i==0:command+=['--quarantine-function-catalog',str(catalog)]
            subprocess.run(command,cwd=ROOT,check=True,timeout=900)
            candidate=emitted/(source+'.mjs');manifest=candidate.with_suffix('.manifest.json');doc=read_json(manifest)
            actual=active_exports(candidate);before=active_exports(owner)
            new=sorted({row['name'] for row in doc['definitions'] if row['status']=='source-first' and row['name'] in actual-before})
            roots_found={row.get('source_name',row['name']) for row in doc['definitions'] if row['status']=='source-first' and row['name'] in actual}
            if not set(roots.split(','))<=roots_found or not new:
                raise ValueError('SCC requested lowering incomplete: '+str(set(roots.split(','))-roots_found))
            argv=sys.argv
            try:
                sys.argv=['install_verified_fragment.py','--manifest',str(manifest),'--target',str(target),'--exports',*new,
                    '--report',str(base/f'integration-{i}.json')]
                install_verified_fragment.main(quarantine_deferred=(i==0))
            finally:sys.argv=argv
            integration=read_json(base/f'integration-{i}.json')
            fragment=owner.parent/Path(integration['fragment']).name
            for path in (owner,owner_doc,fragment):touched.add(path.relative_to(target))
            for row in doc['definitions']:
                name=row['name']
                if row['status']=='source-first' and row.get('linkage')!='internal' and name in new:
                    if name in provider_index and provider_index[name]!=source:raise ValueError('SCC candidate conflicts with '+name)
                    provider_index[name]=source
        validate_graph(target, baseline_ambiguous)
        # Canonical provider graph may change only under the held component lock.
        # Verify candidate bytes first; rollback all replaced files if publication fails.
        def metadata_paths():
            paths={p for p in out.glob('*.json')} | {p for p in (out/'browser-abi').rglob('*') if p.is_file()}
            paths.update({component.BASE/'reports/browser-closure.json',component.BASE/'reports/abi-provider.json',component.BASE/'component-manifest.json'})
            return paths
        originals={path:(path.read_bytes() if path.is_file() else None) for path in ({out/rel for rel in touched}|metadata_paths())}
        try:
            for rel in sorted(touched,key=lambda path:(not path.name.startswith('_source_'),path.as_posix())):
                destination=out/rel
                content=(target/rel).read_bytes();temporary=destination.with_suffix(destination.suffix+'.scc-partial')
                temporary.write_bytes(content);os.replace(temporary,destination)
            validate_graph(out, baseline_ambiguous)
            build(out,out,component.BASE/'reports/browser-closure.json','source/build/src/engine.cpp','enginePreInit')
            checkpoint=component.checkpoint()
            if checkpoint['invalid_imports'] or checkpoint['storage_ownership_conflicts']:
                raise ValueError('Published SCC failed strict canonical checkpoint')
            if any(baseline_ambiguous.get(name)!=owners for name,owners in checkpoint['ambiguous_export_groups'].items()):
                raise ValueError('Published SCC introduced ambiguous source ownership')
        except BaseException:
            for new_metadata in metadata_paths()-originals.keys():new_metadata.unlink(missing_ok=True)
            for destination,content in originals.items():
                if content is None:destination.unlink(missing_ok=True)
                else:destination.write_bytes(content)
                destination.with_suffix(destination.suffix+'.scc-partial').unlink(missing_ok=True)
            raise
        report={'transaction_verified':True,'units':[source for source,_ in requested],
            'published_files':sorted(path.as_posix() for path in touched),'historical_unreferenced_ambiguities':len(baseline_ambiguous),
            'gameplay_verified':False}
        args.report.parent.mkdir(parents=True,exist_ok=True)
        args.report.write_text(json.dumps(report,indent=2)+'\n',encoding='utf-8')
        print(json.dumps(report,indent=2))

if __name__=='__main__':main()
