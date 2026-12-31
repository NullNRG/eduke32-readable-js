// actors.cpp A_CheckSwitchTile. Dynamic access/multi tiles take precedence
// over mapping the two adjacent animation states to the static switch set.
export function isSwitch(pic, fury, names, mapTile, cases) {
  if (fury || pic<=0) return 0;
  if ((pic>=names.MULTISWITCH && pic<=names.MULTISWITCH+3) ||
      pic===names.ACCESSSWITCH || pic===names.ACCESSSWITCH2) return 1;
  for (let j=1;j>=0;--j) if (cases.has(mapTile(pic-j))) return 1;
  return 0;
}
