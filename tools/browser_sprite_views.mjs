// game.cpp view rotation templates. The first parameter is the original
// non-type C++ template argument. cstat is an ABI field reference.
export function getofs_viewtype(rotations,angle) {
  return (((((angle+3072)&2047)*rotations+1024)>>11)%rotations);
}
export function viewtype_mirror(rotations,cstat,frame) {
  if (frame>(rotations>>1)) {
    cstat.value|=4;
    return rotations-frame;
  }
  cstat.value&=~4;
  return frame;
}
export function getofs_viewtype_mirrored(count,cstat,angle) {
  const rotations=count*2-2;
  return viewtype_mirror(rotations,cstat,getofs_viewtype(rotations,angle));
}
