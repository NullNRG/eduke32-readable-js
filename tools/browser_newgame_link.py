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

    modules[screens]+='\nexport { S_PlayMusic, S_StopMusic, S_TryPlaySpecialMusic, VM_OnEvent, S_PauseSounds, S_StopAllSounds };\n'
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

    from browser_actor_switch import switch_table
    spawn=include(build/'A_Spawn/source/duke3d/src/game.cpp.entry.mjs')
    cases,_=switch_table(Path(__file__).resolve().parents[1]/'factory-output/source-tree/eduke32-master/source/duke3d/src')
    # Use the exact generated sprite array reference and target ABI layout.
    sprite,=re.findall(r'^      s = (\(cPointerElementRef\(cRecordPointer\(.*?, newSprite\)\.value\));$', modules[spawn],re.M)
    modules[spawn]+=f'''
import {{ G_GameExit }} from "{entry}";
import {{ fix16_half, fix16_one }} from "{include(root/'source/build/src/engine.cpp.mjs')}";
import {{ G_InitActor, G_TileHasActor__header_59d7d96c1b5d as G_TileHasActor,
  A_CheckEnemySprite__header_3fe771f4aa7a as A_CheckEnemySprite,
  P_Get__header_3382e5673ae1 as P_Get, bitmap_set__header_c55045fa1bbe as bitmap_set,
  klabs__header_ba1b16eb9e0d as klabs, tileGetMapping__header_4ce924747fea as tileGetMapping,
  getceilzofslope__header_47db7368a7f8 as getceilzofslope,
  getflorzofslope__header_8f8433450d5e as getflorzofslope,
  krand__header_47500e6c68b0 as krand, VM_HaveEvent__header_24d009939acc as VM_HaveEvent
}} from "{include(root/'source/duke3d/src/game.cpp.mjs')}";
import * as switchNames from "{include(root/'source/duke3d/src/dnames.cpp.mjs')}";
import {{ g_gameType as switchGame }} from "{include(root/'source/duke3d/src/common.cpp.mjs')}";
import {{ isSwitch }} from "{include(Path(__file__).with_name('browser_actor_switch.mjs'))}";
const switchCases = new Set({cases});
function A_CheckSwitchTile(newSprite) {{
  return isSwitch({sprite}.picnum, switchGame & 128, switchNames, tileGetMapping, switchCases);
}}
'''

    clip=include(build/'A_GetClipdist/source/duke3d/src/actors.cpp.entry.mjs')
    modules[clip]+=f'''
import {{ A_CheckEnemyTile__header_e16554ce55b9 as A_CheckEnemyTile }} from "{include(root/'source/duke3d/src/game.cpp.mjs')}";
'''

    zrange=include(build/'source/build/src/clip.cpp.entry.mjs')
    # Both YAX calls copy disjoint int16 sector arrays and discard the end iterator.
    modules[zrange],count=re.subn(
        r'copy\(([^,]+), cPointerOffset\(\1, ([^,]+), Int16Array.BYTES_PER_ELEMENT\), ([^;]+)\);',
        r'copySectors(\1, \2, \3);',modules[zrange])
    if count!=2: raise ValueError('Unexpected layer sector copies')
    modules[zrange]+=f'''
import {{ bitmap_set__header_47c0671af6f8 as bitmap_set, bitmap_test__header_8c83e0ebeb4f as bitmap_test,
  clamp__header_a00d37dc5f9b as clamp, get_floorspr_clipyou,
  get_floorspr_points__header_dd3353b808f8 as get_floorspr_points,
  get_wallspr_points__header_e2b2948ff5d5 as get_wallspr_points,
  getceilzofslope__header_c69ea6c1752f as getceilzofslope, getflorzofslope__header_0e7910a59130 as getflorzofslope,
  getzsofslope__header_cd4276268ef7 as getzsofslope, klabs__header_ef019e3edcd4 as klabs,
  mulscale14__header_ee2f0426cb99 as mulscale14, spriteGetSlope__header_29cb5a57c213 as spriteGetSlope,
  spriteGetZOfSlope__header_5dbb825636d8 as spriteGetZOfSlope, spriteheightofs__header_bcbc8b009ce9 as spriteheightofs,
  yax_getbunches__header_fe2571291cf6 as yax_getbunches, yax_waltosecmask__header_2cb53f81dc3f as yax_waltosecmask
}} from "{include(root/'source/build/src/clip.cpp.mjs')}";
function copySectors(src,count,dst) {{
  for (let i=0;i<count;i++)
    cDeref(cPointerOffset(dst,i,2),Int16Array).value=cDeref(cPointerOffset(src,i,2),Int16Array).value;
}}
'''

    # Byte-backed nested views can originate in a different translation unit.
    # Dispatch the actual emitted vec3 operator with that view as its receiver.
    limits=include(build/'A_GetZLimits/source/duke3d/src/gameexec.cpp.entry.mjs')
    modules[limits],count=re.subn(
        r'(cRecordObject\(cRecordPointer\(pActor, [^\n]+?\)\.bpos)\.(__cxx_operator_7522eb631b3dbf1c)\(',
        r'__cxx_record_vec3_82cfac1168cb3a1b().prototype.\2.call(\1, ',modules[limits])
    if count!=1: raise ValueError('Expected one actor position inequality')

    fall=include(build/'A_Fall/source/duke3d/src/gameexec.cpp.entry.mjs')
    modules[fall]+=f'''
import {{ VM_GetZRange }} from "{limits}";
import {{ min }} from "{new}";
'''

    interpolation=include(build/'G_SetInterpolation/source/duke3d/src/actors.cpp.entry.mjs')
    if 'export function Sect_ToggleInterpolation(' not in modules[interpolation]:
        raise ValueError('Rebuild G_SetInterpolation with G_ToggleWallInterpolation')
    modules[spawn]+=f'''
import {{ Sect_ToggleInterpolation }} from "{interpolation}";
// actors.h inline wrapper. All connected walls use the same interpolation table.
function Sect_SetInterpolation(sectnum) {{ Sect_ToggleInterpolation(sectnum, 1); }}
'''

    movement=include(build/'A_MoveSpriteClipdist/source/duke3d/src/actors.cpp.entry.mjs')
    modules[movement]+=f'''
import {{ A_CheckEnemyTile__header_e16554ce55b9 as A_CheckEnemyTile }} from "{include(root/'source/duke3d/src/game.cpp.mjs')}";
import {{ spriteheightofs__header_bcbc8b009ce9 as spriteheightofs,
          yax_waltosecmask__header_2cb53f81dc3f as yax_waltosecmask }} from "{include(root/'source/build/src/clip.cpp.mjs')}";
'''
    modules[limits]+=f'import {{ A_SetSprite }} from "{spawn}";\n'
    modules[spawn]+=f'''
// actors.h A_SetSprite and A_MoveSprite. Keep the original signed 32-bit
// products and the vec3_t anonymous union path used by the compiled callee.
export function A_SetSprite(newSprite,cliptype) {{
  const s={sprite};
  const sin=i=>cDeref(cPointerOffset(sintable,i&2047,Int16Array.BYTES_PER_ELEMENT),Int16Array).value;
  const x=Math.imul(s.xvel,sin(s.ang+512))>>14;
  const y=Math.imul(s.xvel,sin(s.ang))>>14;
  const change={{__cxx_anonymous_0:{{__cxx_anonymous_0:{{x,y,z:s.zvel}}}}}};
  return Number(A_MoveSpriteClipdist(newSprite,change,cliptype>>>0,A_GetClipdist(newSprite))===0);
}}
'''

    reset=include(build/'G_ResetAllPlayers/source/duke3d/src/premap.cpp.entry.mjs')
    modules[reset]+=f'''
import {{ P_ResetWeapons, P_ResetInventory }} from "{pre}";
import {{ VM_OnEvent }} from "{screens}";
import {{ fix16_half, fix16_one }} from "{include(root/'source/build/src/engine.cpp.mjs')}";
import {{ tileGetMapping__header_5c2e2e9336d3 as tileGetMapping }} from "{include(root/'source/duke3d/src/premap.cpp.mjs')}";
'''

    insert=include(build/'A_InsertSprite/source/duke3d/src/game.cpp.entry.mjs')
    modules[insert]+=f'''
import {{ G_InitActor, VM_HaveEvent__header_24d009939acc as VM_HaveEvent }} from "{include(root/'source/duke3d/src/game.cpp.mjs')}";
'''

    points=include(build/'G_CollectSpawnPoints/source/duke3d/src/premap.cpp.entry.mjs')
    modules[points]+=f'''
import {{ G_GetTeamPalette__header_9032b7745b64 as G_GetTeamPalette }} from "{include(root/'source/duke3d/src/premap.cpp.mjs')}";
import {{ fix16_one }} from "{include(root/'source/build/src/engine.cpp.mjs')}";
'''

    cache=include(build/'G_CacheMapData/source/duke3d/src/premap.cpp.entry.mjs')
    # Both load-screen calls must use the same browser presentation boundary.
    src=modules[cache].replace('export function G_CacheMapData(', 'export async function G_CacheMapData(')
    src=src.replace('      gameHandleEvents();','      await gameHandleEvents();').replace(
        '      G_DoLoadScreen(tempbuf, pctDisplayed);','      await presentLoad(tempbuf, pctDisplayed);')
    if 'await presentLoad(' not in src or 'await gameHandleEvents(' not in src:
        raise ValueError('Unexpected map cache presentation sites')
    modules[cache]=src.replace('bitmap_test(gotpic,','testGotPic(gotpic,')+f'''
import {{ gameHandleEvents, S_TryPlaySpecialMusic }} from "{screens}";
import {{ G_DoLoadScreen as presentLoad }} from "{menu}";
import {{ min }} from "{new}";
import {{ cacheFlaggedTiles, cacheTilesForSprite, tloadtile, logapproach__header_8521df926f00 as logapproach,
  videoGetRenderMode__header_6000bd412bd0 as videoGetRenderMode,
  bitmap_test__header_45b8709cd7a8 as bitmap_test, bitmap_test__header_d869bd17728c as testGotPic
}} from "{include(root/'source/duke3d/src/premap.cpp.mjs')}";
'''
    modules[level]=modules[level].replace('  G_CacheMapData();','  await G_CacheMapData(); window.entryRun.cacheReturned = true;')

    music=include(build/'S_PlayLevelMusicOrNothing/source/duke3d/src/sounds.cpp.entry.mjs')
    modules[music]+=f'''
import {{ S_PlayMusic, VM_OnEvent }} from "{screens}";
import {{ FX_StopSound }} from "{names['pcm']}";
import {{ xaligned_free__header_30d651c9afbb as xaligned_free }} from "{include(root/'source/duke3d/src/sounds.cpp.mjs')}";
'''
    modules[menu]+='''
// sounds.cpp S_ContinueLevelMusic dispatches to the current player.
export function S_ContinueLevelMusic() {
  const who=menuCell_myconnectindex().value;
  menuScreen.VM_OnEvent(menuDeclarations.loadEvents.EVENT_CONTINUELEVELMUSICSLOT,
                        menuGame.originalPlayerAt(who).i,who);
}
'''
    modules[level]+=f'import {{ S_ContinueLevelMusic }} from "{menu}";\n'

    close=include(build/'Menu_Close/source/duke3d/src/menus.cpp.entry.mjs')
    modules[close]+=f'''
import {{ G_UpdateScreenArea }} from "{menu}";
import {{ S_PauseSounds }} from "{screens}";
'''

    control=include(build/'source/mact/src/control.cpp.entry.mjs')
    modules[control]+=f'''
import {{ klabs__header_bbb008442228 as klabs, ksgn__header_47c00fdfb968 as ksgn }} from "{include(root/'source/mact/src/control.cpp.mjs')}";
import {{ min }} from "{new}";
import {{ clamp, _mm_load_ss, _mm_cvtss_si32 }} from "{include(Path(__file__).with_name('browser_control_scalar.mjs'))}";
'''

    rooms=include(build/'G_DrawRooms/source/duke3d/src/game.cpp.entry.mjs')
    modules[rooms]+=f'''
import {{ VM_OnEvent, VM_OnEventWithReturn__header_584de31ad809 as VM_OnEventWithReturn }} from "{screens}";
import {{ r_ambientlightrecip }} from "{include(build/'osd-handlers/source/duke3d/src/osdcmds.cpp.entry.mjs')}";
import {{ fix16_one, fix16_half, rotatesprite_ as drawWindowTile, windowxy1, windowxy2 }} from "{include(root/'source/build/src/engine.cpp.mjs')}";
import {{ _mm_load_ss, _mm_cvtss_si32, clamp }} from "{include(Path(__file__).with_name('browser_control_scalar.mjs'))}";
import {{ G_ClearGotMirror, G_OROR_DupeSprites, G_DoThirdPerson,
  G_RestoreInterpolations__header_f9a18aa4c842 as G_RestoreInterpolations,
  I_AddForceFeedback__header_848289a49b71 as I_AddForceFeedback,
  divscale22__header_dfc973511742 as divscale22, fix16_clamp__header_15c51fe79beb as fix16_clamp,
  getzsofslope__header_e263db5b96d4 as getzsofslope, klabs__header_ba1b16eb9e0d as klabs,
  mulscale16__header_f97b38ea5f11 as mulscale16, swapbufreverse__header_4269a1f15261 as swapbufreverse,
  videoGetRenderMode__header_0ef762c67d49 as videoGetRenderMode
}} from "{include(root/'source/duke3d/src/game.cpp.mjs')}";
import {{ G_DrawBackground }} from "{sbar}";
function rotatesprite_win(sx,sy,z,a,pic,shade,pal,flags) {{
  drawWindowTile(sx,sy,z,a,pic,shade,pal,flags,0,0,windowxy1.x,windowxy1.y,windowxy2.x,windowxy2.y);
}}
function swap(left,right) {{
  const a=cDeref(left,Uint8Array),b=cDeref(right,Uint8Array),value=a.value;
  a.value=b.value;
  b.value=value;
}}
'''

    camera=include(build/'G_AnimateCamSprite/source/duke3d/src/sector.cpp.entry.mjs')
    modules[camera]+=f'import {{ __cxx_operator_6d2a22ee5048dd1a }} from "{rooms}";\n'

    # Present the level-entry draw without advancing the game's page counters.
    # Do not capture a background-only early return or a failed mask pass.
    for fn,flag in [('renderDrawRoomsQ16','geometry'),('renderDrawMasks','masks')]:
        modules[rooms],count=re.subn(r'(?m)^      '+fn+r'\(.*\);$',
            lambda m:m[0]+'\n      if (window.entryRun.firstDraw) window.entryRun.firstDraw.'+flag+' = true;',
            modules[rooms])
        if count!=2: raise ValueError('Unexpected render sites for '+fn)
    modules[level]+=f'\nimport {{ videoShowFrame as presentWorld }} from "{names["platform"]}";\n'
    modules[level],count=re.subn(r'(?m)^  G_DrawRooms\(.*?, 65536\);$',lambda m:'''
  window.entryRun.firstDraw={geometry:false,masks:false,returned:false};
'''+m[0]+'''
  const firstDraw=window.entryRun.firstDraw;
  firstDraw.returned=true;
  if (firstDraw.geometry && firstDraw.masks) {
    presentWorld(0);
    await new Promise(resolve=>requestAnimationFrame(resolve));
    if (window.captureWorld) await window.captureWorld(document.querySelector('canvas').toDataURL());
  }''',modules[level])
    if count!=1: raise ValueError('Missing initial level draw')

    conveyors=include(build/'G_DoConveyorInterp/source/duke3d/src/actors.cpp.entry.mjs')
    modules[rooms]+=f'import {{ G_ResetConveyorInterp }} from "{conveyors}";\n'
