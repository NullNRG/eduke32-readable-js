"""Resolve original game.h new-game dispatch against the compiled premap units."""
import re
from pathlib import Path


def install(modules,names,include,root,build):
    new=include(build/'source/duke3d/src/premap.cpp.entry.mjs')
    screens=include(build/'source/duke3d/src/screens.cpp.entry.mjs')
    variables=include(build/'source/duke3d/src/gamevars.cpp.entry.mjs')
    exec_key=include(root/'source/duke3d/src/gameexec.cpp.mjs')
    entry=names['entry']
    pre=include(build/'prelevel/source/duke3d/src/premap.cpp.entry.mjs')
    modules[pre]+=f'''
import {{ G_SetupLightSwitches, G_SetupRotfixedSprites, P_ResetTintFade, tloadtile,
  A_ResetVars__header_6cd3fef1b3ca as A_ResetVars,
  tileGetMapping__header_5c2e2e9336d3 as tileGetMapping,
  G_GetForcefieldPicnum__header_8ae53199bfc4 as G_GetForcefieldPicnum }} from "{include(root/'source/duke3d/src/premap.cpp.mjs')}";
import {{ VM_OnEvent as dispatchEvent }} from "{screens}";
import {{ min }} from "{new}";
function VM_OnEvent(event,sprite=-1,player=-1) {{return dispatchEvent(event,sprite,player);}}
'''
    level=include(build/'G_EnterLevel/source/duke3d/src/premap.cpp.entry.mjs')
    menu=include(build/'source/duke3d/src/menus.cpp.entry.mjs')
    sbar=include(build/'source/duke3d/src/sbar.cpp.entry.mjs')
    modules[menu]+='\n'+Path(__file__).with_name('browser_loading.mjs').read_text(encoding='utf8')
    modules[level]=modules[level].replace('export function G_EnterLevel(', 'export async function G_EnterLevel(').replace(
        '  G_DoLoadScreen(', '  await G_DoLoadScreen(')
    if modules[level].count('engineLoadBoard(')!=2: raise ValueError('Unexpected board load branches')
    modules[level]=modules[level].replace('engineLoadBoard(', 'loadPlayerBoard(')
    modules[level]+=f'''
import {{ prelevel }} from "{pre}";
import {{ G_DoLoadScreen, G_UpdateScreenArea, G_LoadMapHack, loadPlayerBoard }} from "{menu}";
import {{ G_DrawBackground }} from "{sbar}";
import {{ S_PauseSounds, S_StopAllSounds, VM_OnEventWithReturn__header_584de31ad809 as VM_OnEventWithReturn }} from "{screens}";
import {{ G_HaveUserMap, Menu_HaveUserMap }} from "{exec_key}";
import {{ FX_SetReverb }} from "{names['pcm']}";
import {{ fix16_one }} from "{include(root/'source/build/src/engine.cpp.mjs')}";
'''
    modules[menu]+=f'''
import * as loadScreen from "{include(root/'source/duke3d/src/screens.cpp.mjs')}";
import * as mapScripts from "{include(root/'source/build/src/scriptfile.cpp.mjs')}";
import * as mapHacks from "{include(root/'source/build/src/mhk.cpp.mjs')}";
import * as mapFiles from "{include(root/'source/build/src/hash.cpp.mjs')}";
import * as loadMap from "{include(root/'source/duke3d/src/premap.cpp.mjs')}";
'''

    modules[screens]+='\nexport { VM_OnEvent, S_PauseSounds, S_StopAllSounds };\n'
    source=modules[new].replace('export function G_NewGame(', 'export async function G_NewGame(')
    source,n=re.subn(r'import \{ MV_VoicePlaying \} from "[^"]+";',f'import {{ MV_VoicePlaying }} from "{names["pcm"]}";',source)
    if n!=1: raise ValueError('Expected compiled FX_SoundActive import')
    source=source.replace('gameHandleEvents();','await gameHandleEvents();')
    modules[new]=source+f"""
import {{ gameHandleEvents, S_PauseSounds, S_StopAllSounds, VM_OnEvent,
  VM_OnEventWithReturn__header_584de31ad809 as VM_OnEventWithReturn,
  G_GetLogoFlags__header_8eb7b53543e9 as G_GetLogoFlags }} from "{screens}";
import {{ Gv_InitWeaponPointers }} from "{variables}";
import {{ Menu_HaveUserMap }} from "{exec_key}";
import {{ originalPlayerAt }} from "{entry}";
// menus.cpp Menu_Close preserves the menu when neither in-game nor playing a demo.
function Menu_Close(index) {{
  if (originalPlayerAt(index).gm & 6) throw Error('In-game Menu_Close requires gameplay state restoration');
}}
export function min(a,b) {{ return b.value<a.value ? b : a; }}
"""
    modules[entry]=modules[entry].replace('        G_NewGame_EnterLevel();','        await G_NewGame_EnterLevel();')
    modules[entry]+=f"""
import {{ G_EnterLevel }} from "{level}";
import {{ G_NewGame }} from "{new}";
import {{ ud as newGameSettings }} from "{include(root/'source/duke3d/src/global.cpp.mjs')}";
export async function G_NewGame_EnterLevel() {{
  const ud=newGameSettings;
  await G_NewGame(ud.m_volume_number,ud.m_level_number,ud.m_player_skill);
  if (await G_EnterLevel(4)) G_BackToMenu();
}}
"""
