// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/audiolib/src/drivers.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.
function i32(value) { return typeof value === "bigint" ? Number(BigInt.asIntN(32,value)) : Number(value) | 0; }

// C/C++ source: source/audiolib/src/drivers.cpp:46
export let ASS_PCMSoundDriver = i32(-2);
export function __cxx_global_cell_b7436cfda3dbd8e4449f9401() {
  return __cxx_global_cell_b7436cfda3dbd8e4449f9401.reference || (__cxx_global_cell_b7436cfda3dbd8e4449f9401.reference = {
    __cReference: true,
    get value() { return ASS_PCMSoundDriver; },
    set value(__cxx_lvalue_0) { ASS_PCMSoundDriver = i32(__cxx_lvalue_0); }
  });
}
