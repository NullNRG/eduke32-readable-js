// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/duke3d/src/premap.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.
import { ClockTicks } from "../../build/src/osd.cpp.mjs";
import { __cxx_global_cell_134f8f7a37f9a3d5a15b9519 } from "./global.cpp.mjs";
import { __cxx_global_cell_579cbee071346f2d65498ce0 } from "./player.cpp.mjs";
import { __cxx_global_cell_34a7b68257676ec1276613a0 } from "./game.cpp.mjs";
import { __cxx_global_cell_8c6782a4c9205a0e62d08d6b } from "./global.cpp.mjs";
import { __cxx_global_cell_0f5d76246695f95afb26af0f } from "./global.cpp.mjs";
import { __cxx_global_cell_25ebc483826d436da41b0007 } from "./global.cpp.mjs";
import { __cxx_global_cell_fcb79810a6ad9af2e41fcedd } from "./global.cpp.mjs";
import { __cxx_global_cell_37d96f0d18da4d1ab96cf9c5 } from "../../build/src/engine.cpp.mjs";

function i32(value) { return typeof value === "bigint" ? Number(BigInt.asIntN(32,value)) : Number(value) | 0; }
function u32(value) { return typeof value === "bigint" ? Number(BigInt.asUintN(32,value)) : Number(value) >>> 0; }
function u64(value) { return BigInt.asUintN(64, BigInt(value)); }

// C/C++ source: source/duke3d/src/premap.cpp:1695
export function G_ResetTimers(saveMoveCnt) {
  (__cxx_global_cell_579cbee071346f2d65498ce0().value = u64(0));
  __cxx_global_cell_37d96f0d18da4d1ab96cf9c5().value.__cxx_operator_d644da4c0f0f209b(__cxx_global_cell_134f8f7a37f9a3d5a15b9519().value.__cxx_operator_d644da4c0f0f209b(__cxx_global_cell_25ebc483826d436da41b0007().value.__cxx_operator_d644da4c0f0f209b(__cxx_global_cell_0f5d76246695f95afb26af0f().value.__cxx_operator_d644da4c0f0f209b((ClockTicks()).__cxx_construct_8716ed38f1dfa06d(0)))));
  (__cxx_global_cell_fcb79810a6ad9af2e41fcedd().value = (u32((u32(1) & 255)) & 255));
  (__cxx_global_cell_34a7b68257676ec1276613a0().value = i32(85));
  if ((!saveMoveCnt)) {
    (__cxx_global_cell_8c6782a4c9205a0e62d08d6b().value = u32(0));
  }
}
