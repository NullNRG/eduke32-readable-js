// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/duke3d/src/osdfuncs.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.
import { __cxx_global_cell_36ae8e7e0609e1ba98b670b6 } from "./dnames.cpp.mjs";
import { __cxx_global_cell_422622c8cb49e6e2f50691e9 } from "./dnames.cpp.mjs";

function i32(value) { return typeof value === "bigint" ? Number(BigInt.asIntN(32,value)) : Number(value) | 0; }

// C/C++ source: source/duke3d/src/osdfuncs.cpp:31
export let osdhightile = i32(1);
export function __cxx_global_cell_83bb4ed8abf068673e649a53() {
  return __cxx_global_cell_83bb4ed8abf068673e649a53.reference || (__cxx_global_cell_83bb4ed8abf068673e649a53.reference = {
    __cReference: true,
    get value() { return osdhightile; },
    set value(__cxx_lvalue_0) { osdhightile = i32(__cxx_lvalue_0); }
  });
}

// C/C++ source: source/duke3d/src/osdfuncs.cpp:36
export let osdrscale = Math.fround(Math.fround(1));
export function __cxx_global_cell_675a671ba8b11019fd9494af() {
  return __cxx_global_cell_675a671ba8b11019fd9494af.reference || (__cxx_global_cell_675a671ba8b11019fd9494af.reference = {
    __cReference: true,
    get value() { return osdrscale; },
    set value(__cxx_lvalue_0) { osdrscale = Math.fround(__cxx_lvalue_0); }
  });
}

// C/C++ source: source/duke3d/src/osdfuncs.cpp:45
export function GAME_isspace(ch) {
  return i32(((ch == 32) || (ch == 9)));
}

// C/C++ source: source/duke3d/src/osdfuncs.cpp:50
export function GAME_getchartile(ch) {
  let ac = i32((i32((ch - i32(33))) + i32(__cxx_global_cell_422622c8cb49e6e2f50691e9().value)));
  return i32((((ac < i32(__cxx_global_cell_422622c8cb49e6e2f50691e9().value)) || (ac > i32(__cxx_global_cell_36ae8e7e0609e1ba98b670b6().value))) ? (-1) : ac));
}

// C/C++ source: @sysroot/usr/include/c++/12/bits/stl_algobase.h:230
export function min__template_774131ccff66371d(__a, __b) {
  if ((__b.value < __a.value)) {
    return __b;
  }
  return __a;
}
