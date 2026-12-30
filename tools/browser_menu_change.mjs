// Included in the translated menus.cpp module. Reuse the existing globals
// and the LP64 record implementations generated for this translation unit.
const mainMenuObjects=new Map();
function menuObject(name) {
  if (Object.hasOwn(menuOwner,name)) return menuOwner[name];
  if (mainMenuObjects.has(name)) return mainMenuObjects.get(name);
  let value;
  function like(template,fields) {
    const original=menuOwner[template];
    const schema=JSON.parse(cByteRecordStorage.get(original).schema);
    const prototypes=schema.prototype ? {[schema.prototype]:()=>Object.getPrototypeOf(original)} : {};
    return cInitByteRecord(schema,fields,null,prototypes);
  }
  if (Object.hasOwn(menuDeclarations.menus,name)) {
    const [format,entries]=menuDeclarations.menus[name];
    value=like('M_SKILL',{title:null,format:menuObject(format),
      entrylist:cPointerArray(entries.length,entries.map(menuObject)),numEntries:entries.length,
      currentEntry:0,currentColumn:0,scrollPos:0});
  } else if (Object.hasOwn(menuDeclarations.entries,name)) {
    const [label,font,format,link]=menuDeclarations.entries[name];
    const text=label.startsWith('"') ? new TextEncoder().encode(JSON.parse(label)+'\0') : menuObject(label);
    value=like('ME_MAIN_HELP',{name:text,font:menuObject(font),format:menuObject(format),
      entry:menuObject(link),type:1,flags:0,ytop:0,ybottom:0});
  } else if (Object.hasOwn(menuDeclarations.links,name)) {
    const [linkID,animation]=menuDeclarations.links[name];
    value=like('MEO_NEWGAMECUSTOM_TEMPLATE',{linkID,animation});
  } else throw new ReferenceError('Missing original menu object '+name);
  mainMenuObjects.set(name,value);
  return value;
}

const originalMenuTable=menuDeclarations.table.map(([name,menuID,parentID,parentAnimation,type])=>({
  get object() { return menuObject(name); },menuID,parentID,parentAnimation,type
}));
let currentScreen=originalMenuTable[0], previousScreen=originalMenuTable[0];

function findMenu(id) {
  let first=0,last=originalMenuTable.length-1;
  while (first<=last) {
    const mid=(first+last)>>1, candidate=originalMenuTable[mid];
    if (candidate.menuID===id) return candidate;
    if (candidate.menuID<id) first=mid+1;
    else last=mid-1;
  }
  return null;
}

function menuRecord(ptr,example) {
  if (!ptr?.__cPointer || ptr.array || ptr.__cRecordPointer) return cRecordObject(ptr);
  const schema=JSON.parse(cByteRecordStorage.get(example).schema);
  const prototypes=schema.prototype ? {[schema.prototype]:()=>Object.getPrototypeOf(example)} : {};
  return cRecordObject(cRecordPointer(ptr,schema,prototypes));
}
const menuEntryOf=ptr=>menuRecord(ptr,menuOwner.ME_MAIN_HELP);
const menuLinkOf=ptr=>menuRecord(ptr,menuOwner.MEO_NEWGAMECUSTOM_TEMPLATE);

function prepareMenu(screen,oldId) {
  if (screen.type!==0 && screen.type!==6)
    throw Error('Menu_AboutToStartDisplaying needs original screen type '+screen.type);
  const menu=screen.object;
  const item=i=>cPointerElementRef(menu.entrylist,i).value;
  const targets=(ptr,id)=>ptr && menuEntryOf(ptr).type===1 &&
    menuLinkOf(menuEntryOf(ptr).entry).linkID===id;
  if (menu.currentEntry>=menu.numEntries || !targets(item(menu.currentEntry),oldId)) {
    for (let i=0;i<menu.numEntries;i++) {
      const ptr=item(i);
      if (ptr && !(menuEntryOf(ptr).flags&4) && targets(ptr,oldId)) {
        menu.currentEntry=i;
        Menu_AdjustForCurrentEntryAssignmentBlind(menu);
        break;
      }
    }
  }
  if (![0,50,100,110].includes(screen.menuID))
    throw Error('Menu_AboutToStartDisplaying needs original menu '+screen.menuID);
  if (menu.currentEntry>=menu.numEntries) menu.currentEntry=0;
  const active=i=>{
    const p=item(i);
    return p && !(menuEntryOf(p).flags&4) && menuEntryOf(p).type!==7;
  };
  for (let i=menu.currentEntry;i>=0;--i) if (active(i)) { menu.currentEntry=i; return; }
  for (let i=menu.currentEntry+1;i<menu.numEntries;++i) if (active(i)) { menu.currentEntry=i; return; }
}

// menus.cpp Menu_Change and gameexec.h VM_OnEventWithReturn. Unsupported
// branches fail explicitly during the startup probe.
export function changeOriginalMenu(id,playerAt) {
  const begin=currentScreen;
  const player=playerAt(menuCell_screenpeek().value);
  if (!player) throw Error('Missing menu player');
  if (menuEvents[menuDeclarations.event])
    throw Error('EVENT_CHANGEMENU requires VM_ExecuteEventWithValue');
  if (id===-1) {
    currentScreen=previousScreen;
    menuCell_g_currentMenu().value=menuCell_g_previousMenu().value;
  } else if (id===-2) throw Error('Menu_Close provider required');
  else if (id>=0) {
    if (id===0 && (playerAt(menuCell_myconnectindex().value).gm&4)) id=50;
    const target=findMenu(id);
    if (!target) return 0;
    if (target.type===2 && target.parentID!==-1 && target.parentID!==-2 &&
        target.parentID!==menuCell_g_currentMenu().value) return 1;
    previousScreen=currentScreen;
    menuCell_g_previousMenu().value=menuCell_g_currentMenu().value;
    currentScreen=target;
    menuCell_g_currentMenu().value=target.menuID;
  } else return 1;
  if (menuCell_g_gameType().value&128) throw Error('FURY menu variant not selected');
  prepareMenu(currentScreen,begin.menuID);
  menuCell_m_menuchange_watchpoint().value=1;
  return 0;
}
