// The glass core behind every wall, the flat roofs inside the parapets and the passage through the north bar.
import { prism, Boxes } from "../../kit/plan.js";
import { FOOT, ROOF, L, GLASS_IN as G, PASS, WEST, COURT, EAST, plan, AX } from "./common.js";
import { put } from "./walls.js";

export function core(b) {
  prism(b, plan(WEST(G)), FOOT, ROOF, "glass", [plan(COURT(G))]);
  prism(b, plan(EAST(G)), FOOT, ROOF, "glass");
  // the roofs: flat, inside the parapets (no reference shows them from above)
  prism(b, plan(WEST(0.3)), ROOF, ROOF + 0.12, "roofGrey", [plan(COURT(0.3))]);
  prism(b, plan(EAST(0.3)), ROOF, ROOF + 0.12, "roofGrey");

  const B = new Boxes();
  const [p0, p1] = PASS;
  // The passage: two storeys high, open from the north road to the middle court. Its floor is the ground at
  // the door; above it the bar goes on. The top storey stands back behind the pergola (north.js).
  put(B, AX, "renderGrey", p0, p1, 0.3, 19.7, FOOT, 0);
  put(B, AX, "glass", p0, p1, G, 20 - G, L[2], L[5]);
  put(B, AX, "glass", p0, p1, 4.5 + G, 20 - G, L[5], ROOF);
  put(B, AX, "stoneWarm", p0 - 0.3, p1 + 0.3, 0, 20, L[2] - 0.5, L[2]);          // the slab over the passage
  put(B, AX, "stoneWarm", p0 - 0.5, p0 + 0.04, 0, 20, 0, L[2] - 0.5);             // its two side walls
  put(B, AX, "stoneWarm", p1 - 0.04, p1 + 0.5, 0, 20, 0, L[2] - 0.5);
  put(B, AX, "roofGrey", p0 - 0.1, p1 + 0.1, 4.5, 19.7, ROOF, ROOF + 0.12);
  put(B, AX, "roofGrey", p0 - 0.1, p1 + 0.1, 0.3, 4.6, L[5], L[5] + 0.12);        // the terrace under the pergola
  // columns in the passage, in two rows
  for (const s of [p0 + 3.75, p0 + 7.5, p0 + 11.25]) for (const d of [0.6, 7, 13, 19.4]) put(B, AX, "stoneWarm", s - 0.35, s + 0.35, d - 0.35, d + 0.35, 0, L[2] - 0.5);
  B.flush(b);
}
