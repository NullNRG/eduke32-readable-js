// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/build/src/communityapi.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.
import { __cxx_private_cell_1579ba6e487199dacdaf9391 } from "./communityapi.cpp.mjs";


// C/C++ source: source/build/src/communityapi.cpp:122
export function communityapiRunCallbacks() {
  if ((!__cxx_private_cell_1579ba6e487199dacdaf9391().value)) {
    return;
  }
  Voidwrap_Steam_RunCallbacks__header_global_9f5ef894913c3931();
}

// C/C++ source: source/voidwrap/include/voidwrap_steam.h:39
export let Voidwrap_Steam_RunCallbacks__header_global_9f5ef894913c3931 = null;
function __cxx_static_address_4f77f3483046f50e6dcd19f1() {
  return __cxx_static_address_4f77f3483046f50e6dcd19f1.reference || (__cxx_static_address_4f77f3483046f50e6dcd19f1.reference = {
    __cReference: true,
    get value() { return Voidwrap_Steam_RunCallbacks__header_global_9f5ef894913c3931; },
    set value(__cxx_lvalue_0) { Voidwrap_Steam_RunCallbacks__header_global_9f5ef894913c3931 = __cxx_lvalue_0; }
  });
}
export function __cxx_private_cell_4f77f3483046f50e6dcd19f1() { return __cxx_static_address_4f77f3483046f50e6dcd19f1(); }
