// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/build/src/rev.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.

// C/C++ source: source/build/src/rev.cpp:7
export let s_buildRev = Uint8Array.from([114, 40, 63, 41, 0]);
export function __cxx_global_cell_552d0c90c43704c86f3ecf87() {
  return __cxx_global_cell_552d0c90c43704c86f3ecf87.reference || (__cxx_global_cell_552d0c90c43704c86f3ecf87.reference = {
    __cReference: true,
    get value() { return s_buildRev; },
    set value(__cxx_lvalue_0) { s_buildRev = __cxx_lvalue_0; }
  });
}

// Original Clang-generated fragment; imports existing owner storage.
export { s_buildTimestamp, __cxx_global_cell_f42b7bf492951f79b8f131ab } from "./_source_legacy_rev_cpp_d053f94eeaaf.mjs";
