"""Lower the original macro-expanded main-menu declarations and sorted Menu_t table."""
import json
import re
import subprocess
from pathlib import Path

from source_first_toolchain import frontend_config
from source_ast_to_js import global_storage_binding, private_storage_binding

OWNER = 'source/duke3d/src/menus.cpp'


def preprocess():
    from recover_browser_component import COMMANDS, SOURCE, component_lock
    command, = [c for c in json.loads(COMMANDS.read_bytes()) if c['file'] == OWNER]
    args = command['arguments'][1:]
    if '-o' in args:
        i = args.index('-o')
        del args[i:i+2]
    front, target = frontend_config()
    flags = [a for a in args if a not in ('-c','-MP','-MMD') and not a.startswith('-O')]
    with component_lock():
        return subprocess.check_output([front,*target,*flags,'-Iplatform/Windows/include',
            '-Iplatform/Windows/include/SDL2','-E','-P'],cwd=SOURCE).decode('utf8')


def declarations(text):
    def block(start):
        return text.split(start,1)[1].split('{',1)[1].split('}',1)[0]
    ids = {name:int(value) for name,value in re.findall(r'(MENU_\w+)\s*=\s*(-?\d+)',block('enum MenuIndex_t'))}
    for typename in ('MenuAnimationType_t','MenuType_t','GameEvent_t'):
        values = [n.strip() for n in block('enum '+typename).split(',') if n.strip()]
        if not all(re.fullmatch(r'\w+',v) for v in values):
            raise ValueError('Unexpected enum expression '+typename)
        ids.update({v:i for i,v in enumerate(values)})
    table = []
    body = text.split('static Menu_t Menus[] = {',1)[1].split('};',1)[0]
    for line in body.splitlines():
        if not line.strip(): continue
        target,menu,parent,animation,kind = re.fullmatch(
            r'\s*\{ &([A-Za-z_]\w*), (\w+), (\w+), (\w+), (\w+) \},?',line).groups()
        table.append([target,ids[menu],ids[parent],ids[animation],ids[kind]])
    if not table or table[0][1]!=ids['MENU_MAIN'] or any(a[1]>=b[1] for a,b in zip(table,table[1:])):
        raise ValueError('Menu_BinarySearch requires strictly ordered menu IDs')
    links = {key:[ids[dest],ids[anim]] for key,dest,anim in re.findall(
        r'static MenuLink_t (MEO_MAIN_\w+) = \{ (\w+), (\w+), \};',text)}
    entries = {}
    for key,label,font,fmt,link in re.findall(
        r'static MenuEntry_t (ME_MAIN_\w+) = \{ ([^,]+), &(\w+), &(\w+), &(\w+), Link, 0, 0, 0, \};', text):
        entries[key] = [label,font,fmt,link]
    menus = {}
    for menu,fmt,group in re.findall(
        r'static MenuMenu_t (M_MAIN(?:_INGAME)?) = \{ __null, &(\w+), (\w+), ARRAY_SIZE\(\3\), 0, 0, 0 \};',text):
        keys = [s.strip().removeprefix('&') for s in block('static MenuEntry_t *'+group+'[] =').split(',') if s.strip()]
        for key in keys:
            if entries[key][-1] not in links: raise ValueError(key)
        menus[menu] = [fmt, keys]
    if len(menus)!=2: raise ValueError('Expected both main menu definitions')
    return dict(table=table,links=links,entries=entries,menus=menus,event=ids['EVENT_CHANGEMENU'],
                loadEvents={k:ids[k] for k in ['EVENT_GETLOADTILE','EVENT_DISPLAYLOADINGSCREEN','EVENT_UPDATESCREENAREA','EVENT_CONTINUELEVELMUSICSLOT']})


def install(modules, names, menu_key, facade, include, root):
    declarations_js=json.dumps(declarations(preprocess()), indent=2)
    source=modules[names['entry']]
    player=next(line for line in source.splitlines() if 'let myplayer = cRecordObject(' in line)
    expr=player.split(' = ',1)[1].rstrip(';')
    index=global_storage_binding('myconnectindex')+'().value'
    if index not in expr: raise ValueError('Missing original player indexing')
    player_at=expr.replace(index,'playerIndex')
    modules[names['entry']]+=f"""
import {{ changeOriginalMenu }} from "{menu_key}";
export function originalPlayerAt(playerIndex) {{ return {player_at}; }}
function Menu_Change(id) {{
  return changeOriginalMenu(id, originalPlayerAt);
}}
"""
    imports=[]
    for unit, variables in [('duke3d/src/menus',['g_currentMenu','g_previousMenu','m_menuchange_watchpoint']),
                            ('duke3d/src/global',['screenpeek']),('build/src/mmulti',['myconnectindex']),
                            ('duke3d/src/common',['g_gameType'])]:
        provider=facade if unit=='duke3d/src/menus' else include(root/('source/'+unit+'.cpp.mjs'))
        for name in variables:
            binding=private_storage_binding(OWNER,name) if name=='g_previousMenu' else global_storage_binding(name)
            imports.append(f'import {{ {binding} as menuCell_{name} }} from "{provider}";')
    event=include(root/'source/duke3d/src/gameexec.cpp.mjs')
    imports.append(f'import {{ apScriptEvents as menuEvents }} from "{event}";')
    imports.append(f'import * as menuOwner from "{facade}";')
    runtime=Path(__file__).with_name('browser_menu_change.mjs').read_text(encoding='utf8')
    modules[menu_key]+='\n'+'\n'.join(imports)+'\nconst menuDeclarations = '+declarations_js+';\n'+runtime


if __name__ == '__main__':
    data=declarations(preprocess())
    print(len(data['table']),data['menus'],data['event'])
