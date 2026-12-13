// The entrance bay in the middle of the north side (191): two brick piers standing a little proud, each with
// the stair's three windows half a storey off the floors and a pale band over each; between them the pale
// middle with three doors under a thick pale canopy, two rows of three windows over it with sunk panels under
// them, and three round-headed windows at the top, their pale rings rising from pale pilasters; over the
// middle, set back behind the piers' tops, a raised brick block with a pale coping; the pale base and its band
// carried across the piers. Drawn in the building's frame: u along the north side, w south, y up (the bay's
// front faces -w).
import * as THREE from "three";
import { Boxes } from "../../kit/plan.js";
import {
  ARCH_R, ARCH_SILL, ATTIC_IN, ATTIC_TOP, B0, B1, BAY_BACK, BAY_C, CANOPY, CANOPY_OUT, CANOPY_W, DOOR, DOOR_W, FLOOR,
  FOOT, MID_OUT, MID_ROWS, MID_S, MID_W, MID_WIN, PIER_OUT, PIER_TOP, PIER_W, PLINTH, RING_R, SPRING, STAIR,
  STAIR_BAND, STAIR_W,
} from "./common.js";

const BRICK = "brickGreyWarm", BASE = "renderGrey", PALE = "claddingPale", FRAME = "screenGrey", GLASS = "glass";
const M0 = BAY_C - MID_W / 2, M1 = BAY_C + MID_W / 2, A0 = B0 + ATTIC_IN, A1 = B1 - ATTIC_IN;

/** A flat shape of points (u, y), with holes, raised from w0 to w1 (its front faces -w). */
function plate(b, m, pts, holes, w0, w1) {
  const s = new THREE.Shape(pts.map(([u, y]) => new THREE.Vector2(u, y)));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(([u, y]) => new THREE.Vector2(u, y))));
  const g = new THREE.ExtrudeGeometry(s, { depth: w1 - w0, bevelEnabled: false, curveSegments: 12 });
  g.translate(0, 0, w0);
  b.add(g, m);
}
/** Points of a half circle round (u, y), radius r, from its right end over to its left. */
const arc = (u, y, r, n = 16) => Array.from({ length: n + 1 }, (_, k) => [u + r * Math.cos((Math.PI * k) / n), y + r * Math.sin((Math.PI * k) / n)]);

export function bay(b) {
  const bx = new Boxes();
  const box = (m, u0, u1, y0, y1, w0, w1) => bx.box(m, u0, u1, y0, y1, w0, w1);

  // the body behind the fronts, up to the piers' tops (its sides show over the main block's roof)
  box(BRICK, B0, B1, FOOT + 0.1, PIER_TOP - 0.2, 0.25, BAY_BACK);

  // ---- the piers -------------------------------------------------------------------------------------------
  for (const [p0, p1] of [[B0, B0 + PIER_W], [B1 - PIER_W, B1]]) {
    const pc = (p0 + p1) / 2, w0 = pc - STAIR_W / 2, w1 = pc + STAIR_W / 2;
    // the brick front, cut round the stair's windows
    const levels = [PLINTH + 0.05, ...STAIR.flat(), PIER_TOP - 0.2];
    for (let k = 0; k + 1 < levels.length; k++) {
      const [y0, y1] = [levels[k], levels[k + 1]];
      if (k % 2 === 1) { box(BRICK, p0, w0, y0, y1, PIER_OUT, 0.3); box(BRICK, w1, p1, y0, y1, PIER_OUT, 0.3); }
      else box(BRICK, p0, p1, y0, y1, PIER_OUT, 0.3);
    }
    // the base and its band, the bands over the stair's windows, the coping (which runs back over the body)
    box(BASE, p0 - 0.06, p1 + 0.06, FOOT, PLINTH, PIER_OUT - 0.06, 0.27);
    box(PALE, p0 - 0.1, p1 + 0.1, PLINTH - 0.02, FLOOR + 0.05, PIER_OUT - 0.1, 0.2);
    for (const y of STAIR_BAND) box(PALE, p0 - 0.04, p1 + 0.04, y, y + 0.2, PIER_OUT - 0.05, PIER_OUT + 0.2);
    box(PALE, p0 - 0.08, p1 + 0.08, PIER_TOP - 0.25, PIER_TOP, PIER_OUT - 0.08, BAY_BACK + 0.08);
    // the stair's windows: two lights and a transom
    for (const [y0, y1] of STAIR) {
      box(GLASS, w0, w1, y0, y1, PIER_OUT + 0.22, PIER_OUT + 0.24);
      box(FRAME, w0 - 0.01, w1 + 0.01, y0 - 0.01, y0 + 0.07, PIER_OUT + 0.14, PIER_OUT + 0.26);
      box(FRAME, w0 - 0.01, w1 + 0.01, y1 - 0.07, y1 + 0.01, PIER_OUT + 0.14, PIER_OUT + 0.26);
      box(FRAME, w0 - 0.01, w0 + 0.07, y0 + 0.07, y1 - 0.07, PIER_OUT + 0.14, PIER_OUT + 0.26);
      box(FRAME, w1 - 0.07, w1 + 0.01, y0 + 0.07, y1 - 0.07, PIER_OUT + 0.14, PIER_OUT + 0.26);
      box(FRAME, pc - 0.03, pc + 0.03, y0 + 0.07, y1 - 0.07, PIER_OUT + 0.14, PIER_OUT + 0.26);
      box(FRAME, w0 + 0.07, w1 - 0.07, y1 - 0.6, y1 - 0.54, PIER_OUT + 0.14, PIER_OUT + 0.26);
    }
  }

  // ---- the pale middle -------------------------------------------------------------------------------------
  // its face, cut round the doors and windows, up to the springing of the round heads
  const opens = [
    ...MID_S.map((s) => ({ s0: BAY_C + s - DOOR_W / 2, s1: BAY_C + s + DOOR_W / 2, y0: DOOR[0], y1: DOOR[1] })),
    ...MID_ROWS.flatMap(([y0, y1]) => MID_S.map((s) => ({ s0: BAY_C + s - MID_WIN / 2, s1: BAY_C + s + MID_WIN / 2, y0, y1 }))),
    ...MID_S.map((s) => ({ s0: BAY_C + s - MID_WIN / 2, s1: BAY_C + s + MID_WIN / 2, y0: ARCH_SILL, y1: SPRING + 0.01 })),
  ];
  const levels = [...new Set([FOOT + 0.03, SPRING, ...opens.flatMap((o) => [o.y0, o.y1])])].filter((y) => y <= SPRING).sort((p, q) => p - q);
  for (let k = 0; k + 1 < levels.length; k++) {
    const [y0, y1] = [levels[k], levels[k + 1]], m = (y0 + y1) / 2;
    let a = M0 - 0.02;
    for (const o of opens.filter((o) => o.y0 < m && o.y1 > m).sort((p, q) => p.s0 - q.s0)) { box(PALE, a, o.s0, y0, y1, MID_OUT, 0.33); a = o.s1; }
    box(PALE, a, M1 + 0.02, y0, y1, MID_OUT, 0.33);
  }
  // the pilasters rising to the rings: each side of each column of windows, from the canopy to the springing
  for (const s of MID_S) {
    const c = BAY_C + s;
    for (const [u0, u1] of [[c - RING_R, c - MID_WIN / 2], [c + MID_WIN / 2, c + RING_R]]) box(PALE, u0, u1, CANOPY[1] - 0.05, SPRING, MID_OUT - 0.08, MID_OUT + 0.05);
    // the panels under the windows, a little proud of the face
    for (const [y0, y1] of [[CANOPY[1] + 0.35, MID_ROWS[0][0] - 0.25], [MID_ROWS[0][1] + 0.3, MID_ROWS[1][0] - 0.25], [MID_ROWS[1][1] + 0.2, ARCH_SILL - 0.15]]) {
      if (y1 - y0 > 0.2) box(PALE, c - MID_WIN / 2 + 0.08, c + MID_WIN / 2 - 0.08, y0, y1, MID_OUT - 0.03, MID_OUT + 0.05);
    }
  }
  // the windows: glass set back, frames of three lights and a transom (the round heads' glass with the attic)
  const win = (c, y0, y1, top = true) => {
    const s0 = c - MID_WIN / 2, s1 = c + MID_WIN / 2;
    box(GLASS, s0, s1, y0, y1, MID_OUT + 0.22, MID_OUT + 0.24);
    const bar = (a, e, ya, yb) => box(FRAME, a, e, ya, yb, MID_OUT + 0.14, MID_OUT + 0.26);
    bar(s0 - 0.01, s1 + 0.01, y0 - 0.01, y0 + 0.07);
    if (top) bar(s0 - 0.01, s1 + 0.01, y1 - 0.07, y1 + 0.01);
    bar(s0 - 0.01, s0 + 0.07, y0 + 0.07, y1 - 0.07);
    bar(s1 - 0.07, s1 + 0.01, y0 + 0.07, y1 - 0.07);
    for (const t of [1 / 3, 2 / 3]) { const m = s0 + MID_WIN * t; bar(m - 0.03, m + 0.03, y0 + 0.07, y1 - 0.07); }
    bar(s0 + 0.07, s1 - 0.07, y1 - 0.6, y1 - 0.54);
  };
  for (const s of MID_S) {
    for (const [y0, y1] of MID_ROWS) win(BAY_C + s, y0, y1);
    win(BAY_C + s, ARCH_SILL, SPRING - 0.1);
  }

  // ---- the doors under the canopy: two leaves each, glazed in their upper half, a glazed light over them ----
  for (const s of MID_S) {
    const c = BAY_C + s, s0 = c - DOOR_W / 2, s1 = c + DOOR_W / 2, top = DOOR[1] - 0.85;
    box(FRAME, s0, s1, DOOR[0], top, 0.15, 0.25);
    box(FRAME, s0, s1, top, top + 0.08, 0.12, 0.25);
    box(GLASS, s0, s1, top + 0.08, DOOR[1], 0.2, 0.22);
    for (const t of [1 / 4, 1 / 2, 3 / 4]) { const m = s0 + DOOR_W * t; box(FRAME, m - 0.025, m + 0.025, top + 0.06, DOOR[1] + 0.02, 0.16, 0.215); }
    for (const [a, e] of [[s0 + 0.12, c - 0.08], [c + 0.08, s1 - 0.12]]) box(GLASS, a, e, DOOR[0] + 1.3, top - 0.15, 0.13, 0.15);
  }

  // ---- the canopy: a thick pale slab on the bay's front, its underside a little darker ------------------------
  box(PALE, BAY_C - CANOPY_W / 2, BAY_C + CANOPY_W / 2, CANOPY[0] + 0.25, CANOPY[1], CANOPY_OUT, 0.0);
  box(PALE, BAY_C - CANOPY_W / 2 + 0.01, BAY_C + CANOPY_W / 2 - 0.01, CANOPY[0], CANOPY[0] + 0.26, CANOPY_OUT + 0.01, CANOPY_OUT + 0.2);
  box(BASE, BAY_C - CANOPY_W / 2 + 0.2, BAY_C + CANOPY_W / 2 - 0.2, CANOPY[0] + 0.2, CANOPY[0] + 0.255, CANOPY_OUT + 0.2, PIER_OUT);

  // ---- the raised block over the middle: brick with holes for the round heads, a pale coping ------------------
  // (the holes and the rings' inner edges a little inside the windows' width, so that no two faces lie together)
  const HR = ARCH_R - 0.02;
  const holes = MID_S.map((s) => [[BAY_C + s - HR, SPRING - 0.15], [BAY_C + s + HR, SPRING - 0.15], ...arc(BAY_C + s, SPRING, HR)]);
  plate(b, BRICK, [[A0, SPRING - 0.2], [A1, SPRING - 0.2], [A1, ATTIC_TOP - 0.2], [A0, ATTIC_TOP - 0.2]], holes, MID_OUT + 0.05, 0.3);
  box(BRICK, A0, A1, SPRING - 0.2, ATTIC_TOP - 0.2, 0.3, BAY_BACK);
  box(PALE, A0 - 0.08, A1 + 0.08, ATTIC_TOP - 0.25, ATTIC_TOP, MID_OUT - 0.03, BAY_BACK + 0.08);
  // the round heads' glass, and the pale rings round them, standing proud of the brick
  for (const s of MID_S) {
    const c = BAY_C + s;
    plate(b, GLASS, [[c - ARCH_R, SPRING - 0.15], [c + ARCH_R, SPRING - 0.15], ...arc(c, SPRING, ARCH_R)], [], MID_OUT + 0.22, MID_OUT + 0.24);
    const outer = arc(c, SPRING, RING_R), inner = arc(c, SPRING, ARCH_R - 0.04).reverse();
    plate(b, PALE, [...outer, ...inner], [], MID_OUT - 0.08, MID_OUT + 0.1);
    box(FRAME, c - 0.03, c + 0.03, SPRING - 0.1, SPRING + ARCH_R - 0.05, MID_OUT + 0.14, MID_OUT + 0.26);
  }
  bx.flush(b);
}
