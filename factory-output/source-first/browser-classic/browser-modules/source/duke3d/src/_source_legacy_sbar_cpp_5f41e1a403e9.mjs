// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/duke3d/src/sbar.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.
function i32(value) { return typeof value === "bigint" ? Number(BigInt.asIntN(32,value)) : Number(value) | 0; }

// C/C++ source: source/duke3d/src/sbar.cpp:27
export let althud_flashing = i32(1);
export function __cxx_global_cell_ff2575bcc3976eb7e2a1ffa3() {
  return __cxx_global_cell_ff2575bcc3976eb7e2a1ffa3.reference || (__cxx_global_cell_ff2575bcc3976eb7e2a1ffa3.reference = {
    __cReference: true,
    get value() { return althud_flashing; },
    set value(__cxx_lvalue_0) { althud_flashing = i32(__cxx_lvalue_0); }
  });
}

// C/C++ source: source/duke3d/src/sbar.cpp:28
export let althud_numbertile = i32(2930);
export function __cxx_global_cell_9a80e973e807bcb445a7b517() {
  return __cxx_global_cell_9a80e973e807bcb445a7b517.reference || (__cxx_global_cell_9a80e973e807bcb445a7b517.reference = {
    __cReference: true,
    get value() { return althud_numbertile; },
    set value(__cxx_lvalue_0) { althud_numbertile = i32(__cxx_lvalue_0); }
  });
}

// C/C++ source: source/duke3d/src/sbar.cpp:29
export let althud_numberpal = i32(0);
export function __cxx_global_cell_a32595c9de8cd1b1b91a9683() {
  return __cxx_global_cell_a32595c9de8cd1b1b91a9683.reference || (__cxx_global_cell_a32595c9de8cd1b1b91a9683.reference = {
    __cReference: true,
    get value() { return althud_numberpal; },
    set value(__cxx_lvalue_0) { althud_numberpal = i32(__cxx_lvalue_0); }
  });
}

// C/C++ source: source/duke3d/src/sbar.cpp:34
export let althud_shadows = i32(1);
export function __cxx_global_cell_1486ab6cb51e1f95d5795a47() {
  return __cxx_global_cell_1486ab6cb51e1f95d5795a47.reference || (__cxx_global_cell_1486ab6cb51e1f95d5795a47.reference = {
    __cReference: true,
    get value() { return althud_shadows; },
    set value(__cxx_lvalue_0) { althud_shadows = i32(__cxx_lvalue_0); }
  });
}
