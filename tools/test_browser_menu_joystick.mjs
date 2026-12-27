import assert from 'node:assert/strict';
import {populateJoystick} from './browser_menu_joystick.mjs';
const entries = n => Array.from({length:n},()=>({}));
const names = n => Array.from({length:n},()=>new Uint8Array(32));
const menu = {
  M_JOYSTICKBTNS:{},M_JOYSTICKAXES:{},ME_JOYSTICKBTNS:entries(13),
  MEL_JOYSTICKBTNS:[],MEO_JOYSTICKBTNS:entries(13),MenuJoystickNames:names(13),
  MEL_JOYSTICKAXES:[],ME_JOYSTICKAXES:entries(2),MenuJoystickAxes:names(2),
  ME_MOUSEJOYSETUPBTNS_TEMPLATE:{type:2},MEO_MOUSEJOYSETUPBTNS_TEMPLATE:{flags:3},
  MEO_JOYSTICKAXES:{linkID:1},MF_Redfont:{},MEF_BigSliders:{}
};
const config = {JoystickFunctions:entries(11),JoystickDigitalFunctions:entries(6)};
const attach = (numButtons,numHats,numAxes,isGameController) =>
  populateJoystick(menu,{numButtons,numHats,numAxes,isGameController},config,i=>i!==1,
    (kind,i)=>kind+'-'+i,(row,index,stride)=>({row,index,stride}));
attach(0,0,0,false);
assert.equal(menu.M_JOYSTICKBTNS.numEntries,0);
assert.equal(menu.M_JOYSTICKAXES.numEntries,0);
attach(7,1,2,true);
assert.equal(menu.M_JOYSTICKBTNS.numEntries,13);
assert.equal(menu.M_JOYSTICKAXES.numEntries,2);
for(const i of [1,6]) assert.equal(menu.ME_JOYSTICKBTNS[i].flags,4);
assert.equal(menu.MEL_JOYSTICKAXES[1].entry,menu.MEO_JOYSTICKAXES);
assert.equal(menu.MEL_JOYSTICKBTNS[7],menu.ME_JOYSTICKBTNS[7]);
assert.equal(menu.MEO_JOYSTICKBTNS[12].data.row,config.JoystickDigitalFunctions[5]);
assert.equal(menu.MEO_JOYSTICKBTNS[7].data.row,config.JoystickFunctions[7]);
assert.equal(new TextDecoder().decode(menu.MenuJoystickNames[8]).split('\0')[0],'Hat 0 Right');
console.log('Controller menu counts, reserved buttons, labels and control references passed');
