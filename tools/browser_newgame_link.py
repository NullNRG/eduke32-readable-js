"""Resolve original game.h new-game dispatch against the compiled premap units."""
import re


def install(modules,names,include,root,build):
    new=include(build/'source/duke3d/src/premap.cpp.entry.mjs')
    screens=include(build/'source/duke3d/src/screens.cpp.entry.mjs')
    variables=include(build/'source/duke3d/src/gamevars.cpp.entry.mjs')
    exec_key=include(root/'source/duke3d/src/gameexec.cpp.mjs')
    entry=names['entry']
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
function min(a,b) {{ return b.value<a.value ? b : a; }}
"""
    modules[entry]=modules[entry].replace('        G_NewGame_EnterLevel();','        await G_NewGame_EnterLevel();')
    modules[entry]+=f"""
import {{ G_NewGame }} from "{new}";
import {{ ud as newGameSettings }} from "{include(root/'source/duke3d/src/global.cpp.mjs')}";
export async function G_NewGame_EnterLevel() {{
  const ud=newGameSettings;
  await G_NewGame(ud.m_volume_number,ud.m_level_number,ud.m_player_skill);
  if (await G_EnterLevel(4)) G_BackToMenu();
}}
"""
