// menus.cpp M_RunMenu_Menu with actually_draw=0, then
// Menu_AdjustForCurrentEntryAssignment. All coordinates use 16.16 units.
function scale(a,b) {
  return Number(BigInt.asIntN(32,(BigInt(a|0)*BigInt(b|0))>>16n));
}
export function adjustSelection(menu, entryAt, record, spacer, currentMenu) {
  const format = record(menu.format,'MMF_Top_Skill');
  const top = format.pos.y, bottom = Math.abs(format.bottomcutoff);
  const layout = [];
  let sum = 0;
  for (let i=0;i<menu.numEntries;++i) {
    const ptr=entryAt(menu.entrylist,i);
    if (!ptr) continue;
    const entry=record(ptr,'ME_SKILL');
    if (entry.flags&4) continue;
    const font=record(entry.font,'MF_Redfont');
    const height=entry.type===spacer ? scale(record(entry.entry,'MEO_Space2').height,font.zoom) :
      scale(font.emptychar.y+font.ypadding,font.zoom);
    const margin=scale(record(entry.format,'MEF_CenterMenu').marginBottom,font.zoom);
    layout.push({entry,height,margin});
    sum=(sum+height)|0;
  }
  const spacing=format.bottomcutoff<0 ? ((bottom-top-sum)/Math.max(1,layout.length-1))|0 : 0;
  let y=0;
  for (const {entry,height,margin} of layout) {
    entry.ytop=(top+y)|0;
    entry.ybottom=(entry.ytop+height)|0;
    y=(y+height+(spacing ? Math.min(spacing,margin) : margin))|0;
  }
  const ptr=entryAt(menu.entrylist,menu.currentEntry);
  if (!ptr) throw RangeError('Menu selection is not bound');
  const selected=record(ptr,'ME_SKILL');
  // The original focus hook also loads save headers on these two screens.
  if (currentMenu===300 || currentMenu===350)
    throw Error('Menu_EntryFocus requires save header provider');
  if (selected.ybottom-menu.scrollPos>bottom) menu.scrollPos=(selected.ybottom-bottom)|0;
  else if (selected.ytop-menu.scrollPos<top) menu.scrollPos=(selected.ytop-top)|0;
  return ptr;
}
