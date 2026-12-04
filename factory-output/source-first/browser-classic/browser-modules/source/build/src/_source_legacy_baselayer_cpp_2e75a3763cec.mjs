// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/build/src/baselayer.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.
import { engineLogCallback } from "./baselayer.cpp.mjs";
import { __cxx_global_cell_15062f896ae6daef493e80a9 } from "./loguru.cpp.mjs";
import { loguru_add_callback } from "../../../browser-abi/loguru_provider.mjs";
import { loguru_add_file } from "../../../browser-abi/loguru_provider.mjs";
import { loguru_remove_callback } from "../../../browser-abi/loguru_provider.mjs";

function i32(value) { return typeof value === "bigint" ? Number(BigInt.asIntN(32,value)) : Number(value) | 0; }

// C/C++ source: source/build/src/baselayer.cpp:249
const __cxx_literal_0f5189e0084a906def70 = Uint8Array.from([101, 110, 103, 105, 110, 101, 0]);
const __cxx_literal_5b571d1b8bce0537aa8e = Uint8Array.from([101, 110, 103, 105, 110, 101, 0]);
export function engineSetLogFile(fn, verbosity, mode) {
  (__cxx_global_cell_15062f896ae6daef493e80a9().value = i32(verbosity));
  loguru_remove_callback(__cxx_literal_0f5189e0084a906def70);
  loguru_add_callback(__cxx_literal_5b571d1b8bce0537aa8e, engineLogCallback, null, verbosity, null, null);
  loguru_add_file(fn, mode, verbosity);
}
