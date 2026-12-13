// The body: the nave, under the main roof, and an aisle to each side of it under a lean-to roof, all grey-blue
// brick. The aisles' east ends stand either side of the towers, each with one window under a pale lintel band
// and a pale band higher up (152, 100). The sides and the back are not seen in any picture: their windows are set
// by the same rule as the aisles' ends, one every BAY, and the back of the nave has three windows in each storey
// where the front has its three doors and three windows.
import { Boxes, prism, wallsOf, inset } from "../../kit/plan.js";
import { FOOT, FLOOR, NAVE, RECESS, TOWER, WING_BACK, AISLE, WIN, BAY, UPPER, DOOR, WALL_TOP, GLASS_IN } from "./common.js";
import { HD, HW, rect, wallFacing, along, wallFace, PALE } from "./shapes.js";

/** The columns of windows from a to b along a wall: as many bays as fit, in the middle. */
function bays(a, b, wins) {
  const n = Math.max(1, Math.floor((b - a - 0.8) / BAY)), first = (a + b) / 2 - ((n - 1) * BAY) / 2;
  return Array.from({ length: n }, (_, k) => ({ s: first + k * BAY, w: WIN.w, wins }));
}
const LOW = [[WIN.y0, WIN.y1]];

export function body(b) {
  const bx = new Boxes();
  const front = HD - WING_BACK;
  const aisles = [rect(-HD, front, NAVE - 0.3, HW), rect(-HD, front, -HW, -NAVE + 0.3)];
  const nave = rect(-HD + 0.2, HD - RECESS, -NAVE, NAVE);
  // the rooms behind the glass, and a dark core inside them so that the sun does not shine through
  for (const p of aisles) {
    prism(b, inset(p, GLASS_IN), FOOT + 0.1, AISLE.top - 0.25, "glass");
    prism(b, inset(p, 1.0), FOOT + 0.2, AISLE.top - 0.35, "void");
  }
  prism(b, inset(nave, GLASS_IN), FOOT + 0.15, WALL_TOP - 0.2, "glass");
  prism(b, inset(nave, 1.2), FOOT + 0.25, WALL_TOP - 0.4, "void");

  for (const [k, p] of aisles.entries()) {
    const sg = k === 0 ? 1 : -1, walls = wallsOf(p);
    const side = wallFacing(walls, 0, sg), end = wallFacing(walls, 1, 0), rear = wallFacing(walls, -1, 0);
    // the outer side: windows by rule along it
    wallFace(bx, side, -0.02, side.l + 0.02, FOOT, AISLE.top, bays(0, side.l, LOW));
    // the east end, from inside the tower's side to the corner: one window (152)
    const e0 = along(end, front, sg * (TOWER.c1 - 0.25)), e1 = along(end, front, sg * HW), m = along(end, front, sg * (TOWER.c1 + HW) / 2);
    wallFace(bx, end, Math.min(e0, e1) - 0.02, Math.max(e0, e1) + 0.02, FOOT, AISLE.top, [{ s: m, w: WIN.w, wins: [[WIN.y0, WIN.y1, { lintel: 0.2 }]] }]);
    // the back end, from the nave's wall to the corner: one window, as at the east end
    const r0 = along(rear, -HD, sg * (NAVE - 0.3)), r1 = along(rear, -HD, sg * HW), rm = along(rear, -HD, sg * (NAVE + HW) / 2);
    wallFace(bx, rear, Math.min(r0, r1) - 0.02, Math.max(r0, r1) + 0.02, FOOT, AISLE.top, [{ s: rm, w: WIN.w, wins: LOW }]);
    // the pale band round the aisle's three outer walls (152)
    for (const w of [side, end, rear]) {
      const [a0, a1] = w === side ? [-0.1, w.l + 0.1] : w === end ? [Math.min(e0, e1) - 0.1, Math.max(e0, e1) + 0.1] : [Math.min(r0, r1) - 0.1, Math.max(r0, r1) + 0.1];
      bx.add(PALE, w.p, w, a0, a1, -0.2, 0.08, AISLE.band[0], AISLE.band[1]);
    }
  }

  // the nave: its back wall rises over the aisles' backs to the main roof; three windows in each storey where
  // the front has its doors and windows (not seen: by rule)
  const nw = wallsOf(nave), back = wallFacing(nw, -1, 0), m = back.l / 2;
  const cols = [-1, 0, 1].map((k) => ({ s: m + k * DOOR.step, w: WIN.w + 0.2, wins: [[FLOOR + 0.9, FLOOR + 2.6], [UPPER.y0, UPPER.y1]] }));
  wallFace(bx, back, 0, back.l, FOOT, WALL_TOP, cols);
  bx.add(PALE, back.p, back, -0.05, back.l + 0.05, -0.2, 0.08, UPPER.y1, WALL_TOP + 0.04);
  // the nave's sides, seen only in the strip over the aisles' roofs
  for (const sg of [1, -1]) {
    const w = wallFacing(nw, 0, sg);
    bx.add("brickGrey", w.p, w, 0, w.l, -0.45, 0, AISLE.top - 0.4, WALL_TOP);
    bx.add(PALE, w.p, w, 0.05, w.l - 0.05, -0.2, 0.06, UPPER.y1, WALL_TOP + 0.04);
  }
  bx.flush(b);
}
