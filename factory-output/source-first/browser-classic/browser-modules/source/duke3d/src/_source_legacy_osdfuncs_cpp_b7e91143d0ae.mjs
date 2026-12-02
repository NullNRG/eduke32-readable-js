// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/duke3d/src/osdfuncs.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.

// C/C++ source: source/duke3d/src/osdfuncs.cpp:36
export let osdscale = Math.fround(Math.fround(1));
export function __cxx_global_cell_c050ad972e45044e662a1262() {
  return __cxx_global_cell_c050ad972e45044e662a1262.reference || (__cxx_global_cell_c050ad972e45044e662a1262.reference = {
    __cReference: true,
    get value() { return osdscale; },
    set value(__cxx_lvalue_0) { osdscale = Math.fround(__cxx_lvalue_0); }
  });
}
