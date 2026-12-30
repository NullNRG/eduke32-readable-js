"""Link demo.cpp's single-player menu loop to existing compiled owners."""
from pathlib import Path
from source_ast_to_js import global_storage_binding, private_storage_binding


def install(modules,names,include,root,build):
    entry=names['entry']
    def fragment(unit):
        return include(build/('source/duke3d/src/'+unit+'.cpp.entry.mjs'))
    screen,menu,demo,background=map(fragment,('screens','menus','demo','sbar'))
    modules[screen]+='\nexport { videoClearScreen, VM_HaveEvent, S_PlaySound, renderFlushPerms, P_SetGamePalette, videoNextPage, FX_StopAllSounds, S_ClearSoundLocks, I_ClearAllInput, engineFPSLimit, gameHandleEvents, rotatesprite_fs };\n'
    if 'Boolean(G_PlaybackDemo())' not in modules[entry]:
        raise ValueError('Missing original demo dispatch')
    modules[entry]=modules[entry].replace('Boolean(G_PlaybackDemo())','Boolean(await G_PlaybackDemo(demoAPI))')
    imports=[]
    cells=[]
    for unit,fields in [('duke3d/src/demo','g_demo_playFirstFlag g_demo_profile g_demo_exitAfter g_whichDemo'),
                        ('duke3d/src/global','ud ready2send pub pus'),
                        ('duke3d/src/network','g_netServer'),('build/src/mmulti','myconnectindex')]:
        owner='source/'+unit+'.cpp'
        key=include(root/(owner+'.mjs'))
        for field in fields.split():
            symbol,=[s for s in (global_storage_binding(field),private_storage_binding(owner,field)) if s in modules[key]]
            imports.append(f'import {{ {symbol} as demoCell_{field} }} from "{key}";')
            cells.append(f'{field}:demoCell_{field}')
    controls=include(root/'source/duke3d/src/menus.cpp.mjs')
    for alias,key in [('screen',screen),('menu',menu),('demo',demo),('background',background),('controls',controls)]:
        imports.append(f'import * as demo_{alias} from "{key}";')
    adapter=include(Path(__file__).with_name('browser_demo.mjs'))
    imports.append(f'import {{ G_PlaybackDemo }} from "{adapter}";')
    modules[entry]+='\n'+'\n'.join(imports)+'\nconst demoAPI={cells:{'+','.join(cells)+'},'+"""
        player: originalPlayerAt, screen:demo_screen,menu:demo_menu,demo:demo_demo,
        controls:demo_controls,background:demo_background,exit:()=>G_GameExit(null),
        async presented() {
            window.entryRun.menuFrames=(window.entryRun.menuFrames||0)+1;
            if (window.onMenuPresented) await window.onMenuPresented();
        }
    };
export function invalidateGamePages() { demoAPI.cells.pub().value=demoAPI.cells.pus().value=1; }
"""

    libs={'menuScreen':screen,'menuGame':entry,'menuBytes':include(root.parents[3]/'runtime/source_bytes.mjs')}
    for name,unit in [('menuState','duke3d/src/global'),('menuNet','duke3d/src/network'),('menuTiles','duke3d/src/dnames'),
                      ('menuText','duke3d/src/text'),('menuDefs','duke3d/src/gamedef'),
                      ('menuTimer','build/src/timer'),('menuEngine','build/src/engine')]:
        libs[name]=include(root/('source/'+unit+'.cpp.mjs'))
    modules[menu]+='\n'+''.join(f'import * as {name} from "{spec}";\n' for name,spec in libs.items())
    modules[menu]+=Path(__file__).with_name('browser_main_menu.mjs').read_text(encoding='utf8')
