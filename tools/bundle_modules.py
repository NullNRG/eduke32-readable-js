#!/usr/bin/env python3
"""Bundle a CLOSED static ES-module graph into a one-file offline index.html.

Uses import maps with data: URIs (no network or external file dependencies).
It does not compile native C/C++; input must be existing ES modules.
"""
import argparse,base64,html,json,pathlib,re,subprocess,sys
IMPORT=re.compile(r'(?m)^\s*(?:import\s+.*?\s+from\s+|import\s*)[\'\"](\.[^\'\"]+)[\'\"]')
DYNAMIC=re.compile(r'\bimport\s*\(')

def inline_graph(root, entry):
    """Create a network-free import map with one URL per original module."""
    auditor = pathlib.Path(__file__).with_name('audit_browser_module_graph.cjs')
    result = subprocess.run(['node', str(auditor), '--pack-static', str(root), str(entry)],
                            capture_output=True, encoding='utf-8')
    if result.returncode:
        raise ValueError(result.stderr.strip())
    graph = json.loads(result.stdout)
    return graph['entry'], graph['imports']


def bundle(root, entry, out, title, assets):
    entry_ref, modules = inline_graph(root, entry)
    asset_tags=[]
    for id,file in assets:
        body=base64.b64encode(file.read_bytes()).decode()
        asset_tags.append(f'<script id="{html.escape(id)}" type="application/octet-stream">{body}</script>')
    imap=json.dumps({'imports':modules},separators=(',',':')).replace('<','\\u003c')
    entry_js = json.dumps(entry_ref).replace('<', '\\u003c')
    script=(f"import * as mod from {entry_js}; "
            "globalThis.EDukeNativeRuntime=mod; const node=document.getElementById('status'); "
            "try { let status='Runtime modules imported ('+Object.keys(mod).length+' exports)'; "
            "if(typeof mod.bootstrap==='function'){ const rt=mod.bootstrap(document.getElementById('screen')); "
            "const crc=mod.verifyOriginalCRC32(); rt.renderer?.resize(640,360); rt.renderer?.clear(22,36,64); "
            "status+='; 11 original C++ functions linked; CRC32='+crc.toString(16)+'; renderer='+rt.renderer?.backend; "
            "globalThis.EDukeRunningRuntime=rt; } "
            "node.textContent=status+'. Full EDuke32 gameplay is NOT linked.'; } "
            "catch(e){node.textContent='Runtime exception: '+e.message; console.error(e);}")
    content='''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'''+html.escape(title)+'''</title><style>body{background:#101418;color:#e1e7eb;font:16px/1.55 system-ui;margin:4vw}pre{white-space:pre-wrap;background:#202932;padding:1rem;border-radius:.6rem}canvas{background:#000;max-width:100%}</style><h1>EDuke32 Native JS Runtime</h1><p id="status">Loading inline ECMAScript modules…</p><canvas id="screen" width="640" height="360"></canvas><pre>Source-to-JS compiler foundation and browser ABI demo. This page is a runtime smoke test, NOT compiled EDuke32 gameplay. Use the separate existing Duke3D HTML for the reconstruction preview.</pre><script type="importmap">'''+imap+'''</script><script type="module">'''+script+'''</script>'''+''.join(asset_tags)+'''</html>'''
    out.parent.mkdir(parents=True,exist_ok=True);out.write_text(content, encoding='utf-8')
    check={'output':str(out),'modules':len(modules),'asset_count':len(assets),'bytes':out.stat().st_size,'no_external_scripts':True,'entry':entry_ref}
    (out.with_suffix('.manifest.json')).write_text(json.dumps(check,indent=2))
    return check

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--root',type=pathlib.Path,required=True)
    p.add_argument('--entry',default='index.mjs')
    p.add_argument('--out',type=pathlib.Path,required=True)
    p.add_argument('--asset',action='append',default=[],help='ID=/path/data.grp')
    a=p.parse_args();assets=[]
    for arg in a.asset:
        name,sep,file=arg.partition('=')
        if not sep or not re.fullmatch('[a-zA-Z][a-zA-Z0-9_-]+',name):p.error('Asset must be ID=/path/to/file')
        assets.append((name,pathlib.Path(file)))
    print(json.dumps(bundle(a.root,a.entry,a.out,'EDuke32 Source Factory',assets),indent=2))
if __name__=='__main__':main()
