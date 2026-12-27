// menus.cpp lines 1860–1916, using the original array objects and references.
// Input names are bounded C strings. The source reserves Start for Escape.
export function populateJoystick(menu, joystick, config, hasButton, getName, pointer, bytes) {
  const directions = ['Up','Right','Down','Left'];
  const count = joystick.numButtons + 4 * joystick.numHats;
  const total = count + 2 * Number(joystick.isGameController);
  const copyName = (dst,src) => {
    const input = typeof src === 'string' ? new TextEncoder().encode(src) : bytes(src);
    if (!input || dst.length !== 32) throw Error('Invalid control name storage');
    dst.fill(0);
    let i=0;
    while (i<32 && i<input.length && input[i]) { dst[i]=input[i]; i++; }
  };
  const copyFields = (dst,src) => {
    for (const key of Object.keys(src)) dst[key] = src[key];
  };
  for (let i=0;i<total;i++) {
    const entry=menu.ME_JOYSTICKBTNS[i];
    const name=menu.MenuJoystickNames[i];
    if (i<joystick.numButtons) {
      if (i===6 || !hasButton(i)) {
        Object.assign(entry,{name:null,font:null,format:null,entry:null,type:0,flags:4,ytop:0,ybottom:0});
        continue;
      }
      copyName(name,getName(1,i));
    } else if (i<count) {
      const index=i-joystick.numButtons;
      copyName(name,'Hat '+(index>>2)+' '+directions[index%4]);
    } else copyName(name,getName(0,i-joystick.numButtons+4));
    menu.MEL_JOYSTICKBTNS[i]=entry;
    copyFields(entry,menu.ME_MOUSEJOYSETUPBTNS_TEMPLATE);
    entry.name=name;
    const option=menu.MEO_JOYSTICKBTNS[i];
    entry.entry=option;
    copyFields(option,menu.MEO_MOUSEJOYSETUPBTNS_TEMPLATE);
    option.data=i<count ? pointer(config.JoystickFunctions[i],0,4) :
      pointer(config.JoystickDigitalFunctions[i-count+4],1,4);
  }
  menu.M_JOYSTICKBTNS.numEntries=total;
  for (let i=0;i<joystick.numAxes;i++) {
    const entry=menu.ME_JOYSTICKAXES[i];
    const name=menu.MenuJoystickAxes[i];
    copyName(name,getName(0,i));
    Object.assign(entry,{name,font:menu.MF_Redfont,format:menu.MEF_BigSliders,
      entry:menu.MEO_JOYSTICKAXES,type:1,flags:0,ytop:0,ybottom:0});
    menu.MEL_JOYSTICKAXES[i]=entry;
  }
  menu.M_JOYSTICKAXES.numEntries=joystick.numAxes;
}
