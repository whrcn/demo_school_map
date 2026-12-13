// The low tiled block at A's south corner, by the entrance court: one storey, in pale tiles with a metal coping,
// standing a little proud of the piers (panorama 76, close by). About 8 m along the south-east face and 4.6 m
// deep; nothing like it is seen at the other corners.
import { Boxes } from "../../kit/plan.js";
import { BLOCKS, FOOT, PIER_FACE, ringAt, wallsOfRing } from "./common.js";
import { M } from "./materials.js";

export const BOX = { along: 8.0, deep: 4.6, top: 4.4, out: 0.25 };

export function corner(b) {
  const x = new Boxes();
  for (const k of BLOCKS) {
    if (!k.box) continue;
    // A's ring: north, west, south, east corners; the south-east face runs from the south corner (index 2)
    const w = wallsOfRing(k.outer)[2], p = ringAt(k.outer, PIER_FACE)[2];
    x.add(M.wall, p, w, -BOX.out, BOX.along, -BOX.deep, BOX.out, FOOT - 0.2, BOX.top);
    x.add(M.coping, p, w, -BOX.out - 0.06, BOX.along + 0.06, -BOX.deep + 0.05, BOX.out + 0.06, BOX.top - 0.1, BOX.top + 0.12);
  }
  x.flush(b);
}
