"""Connect the original screens.cpp entry fragment to the browser player."""
import json
import re
from pathlib import Path
from source_ast_to_js import global_storage_binding, private_storage_binding


def install(modules, names, key, include, root, build):
    src = modules[key]
    app = modules[names['entry']]
    if app.count('G_DisplayLogo();') != 1:
        raise ValueError('Unexpected original logo call site')
    modules[names['entry']] = app.replace('function app_main(', 'async function app_main(').replace(
        'G_DisplayLogo();', 'await G_DisplayLogo();')
    for fn in ('G_DisplayLogo','G_FadePalette','fadepal','gameDisplay3DRScreen','gameDisplayTitleScreen'):
        if 'export function '+fn+'(' not in src:
            raise ValueError('Missing screens.cpp definition '+fn)
        src=src.replace('export function '+fn+'(', 'export async function '+fn+'(')
    # Yield at original video and event boundaries, never inside a draw pass.
    src=re.sub(r'(?m)^( +)(G_FadePalette|fadepal|fadepaltile|gameDisplay3DRScreen|gameDisplayTitleScreen|Anim_Play|gameHandleEvents|videoNextPage)\(',
               r'\1await \2(',src)
    files={'engine':'build/src/engine', 'sounds':'duke3d/src/sounds','game':'duke3d/src/game',
           'globalData':'duke3d/src/global','cache':'build/src/cache1d','network':'duke3d/src/network',
           'input':'duke3d/src/input','vfs':'build/src/vfs','screen':'duke3d/src/screens'}
    bindings={alias:include(root/('source/'+unit+'.cpp.mjs')) for alias,unit in files.items()}
    bindings.update(entry=names['entry'],surface=names['platform'],osd=names['osd'],music=names['music'],pcm=names['pcm'],
                    intro=include(Path(__file__).with_name('browser_intro.mjs')),
                    pageDriver=include(Path(__file__).with_name('browser_next_page.mjs')),
                    storage=include(root.parents[3]/'runtime/source_bytes.mjs'))
    imports=''.join(f'import * as logo_{alias} from "{spec}";\n' for alias,spec in bindings.items())
    cells={}
    for alias,fields in [('engine','guniqhudid permhead permtail beforedrawrooms numframes'),
                         ('sounds','SoundPaused g_dukeTalk MusicPaused MusicIsWaveform MusicVoice MusicPtr'),
                         ('globalData','g_musicSize g_musicIndex ud')]:
        for field in fields.split():
            owner='source/'+files[alias]+'.cpp'
            choices=[v for v in [global_storage_binding(field),private_storage_binding(owner,field)]
                     if v in modules[bindings[alias]]]
            binding,=choices
            cells[field]=f'logo_{alias}.{binding}'
    getters='const logoCells = {\n'+',\n'.join('  '+k+': '+v for k,v in cells.items())+'\n};\n'
    # The same Clang layout is used by the sound startup loop.
    audio=(build/'source/duke3d/src/sounds.cpp.entry.mjs').read_text(encoding='utf8')
    schema,_=json.JSONDecoder().raw_decode(audio.split('cRecordPointer(snd.value, ',1)[1])
    getters+='const logoSoundSchema = '+json.dumps(schema)+';\n'
    service=Path(__file__).with_name('browser_logo_services.mjs').read_text(encoding='utf8')
    modules[key]=imports+getters+src+'\n'+service

    # Keep the original generic blit for other formats and scaling modes.
    marker='export function softsurface_blitBuffer(destBuffer, destBpp) {'
    owner,=[name for name,body in modules.items() if marker in body]
    fast=include(Path(__file__).with_name('browser_blit.mjs'))
    modules[owner]=(f'import {{blit32 as browserBlit32}} from "{fast}";\n'
        +modules[owner].replace(marker,marker+
        '\n  if (destBuffer && buffer && (destBpp===24 || destBpp===32) && browserBlit32(destBuffer,buffer,scanPosLookupTable,pPal,bufferRes,destBufferRes,yScale16)) return;'))

    start='export function vlineasm4(cnt, p) {'
    owners=[name for name,body in modules.items() if start in body]
    if len(owners)==1:
        owner=owners[0]
        body=modules[owner]
        a=body.index(start)
        b=body.index('\n}',a)
        fragment=body[a:b]
        loop='  for (; (cnt >= i64(4));'
        if loop in fragment and 'let ourbpl =' in fragment and 'memcpy(cPointerOffset(vplce,' in fragment:
            prefix="""  const refs = array => [0,1,2,3].map(i=>cPointerElementRef(array,i).value);
  if (browserDrawFour(cnt,p,ourbpl,logy,vplc,vinc,refs(pal),refs(buf))) cnt=0n;
"""
            modules[owner]=(f'import {{drawFour as browserDrawFour}} from "{fast}";\n'
                +body[:a]+fragment.replace(loop,prefix+loop,1)+body[b:])
