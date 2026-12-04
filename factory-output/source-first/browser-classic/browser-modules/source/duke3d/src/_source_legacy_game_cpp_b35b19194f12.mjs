// Source-first C/C++ -> JavaScript (original identifiers/structured statements).
// Original translation unit: source/duke3d/src/game.cpp
// Status: partial STRICT semantic conversion, not a full engine module.
// Narrowing helpers preserve C integer widths; no CPU/opcode interpreter.
import { Net_GetPackets } from "./network.cpp.mjs";
import { handleevents } from "../../build/src/sdlayer.cpp.mjs";

function i32(value) { return typeof value === "bigint" ? Number(BigInt.asIntN(32,value)) : Number(value) | 0; }

// C/C++ source: source/duke3d/src/game.h:463
export function gameHandleEvents() {
  Net_GetPackets();
  return i32(handleevents());
}
