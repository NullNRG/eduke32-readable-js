// Scalar lane used by control.cpp Blrintf. The original SSE conversion uses
// nearest-even rounding, with INT32_MIN as the invalid conversion result.
export function _mm_load_ss(cell) { return Math.fround(cell.value); }
export function _mm_cvtss_si32(value) {
  const x=Math.fround(value);
  if (!Number.isFinite(x) || x>=2147483648 || x< -2147483648) return -2147483648;
  const low=Math.floor(x), fraction=x-low;
  return (low + Number(fraction>0.5 || (fraction===0.5 && (low&1)!==0)))|0;
}
export function clamp(value,lo,hi) {
  return value<lo ? lo : value>hi ? hi : value;
}
