// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/duke3d/src/rts.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.

// C/C++ source: source/duke3d/src/rts.cpp:33
export let rts_lumplockbyte = new Uint8Array(11);
function __cxx_static_address_57f1e99666179d7a5dc9abed() {
  return __cxx_static_address_57f1e99666179d7a5dc9abed.reference || (__cxx_static_address_57f1e99666179d7a5dc9abed.reference = {
    __cReference: true,
    get value() { return rts_lumplockbyte; },
    set value(__cxx_lvalue_0) { throw new TypeError("static aggregate/const address assignment needs proven copy semantics"); }
  });
}
