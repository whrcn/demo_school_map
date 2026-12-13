// The walls, drawn along the outline's own lines by one rule (panorama 40, the main front): grey brick from the
// foot to the parapet; in the three upper storeys windows in pairs, each opening floor-high with a red panel on its
// outer jamb, white rails across its lower part and a dark grey hood over its head; in the tall ground storey
// windows under them in pale stone surrounds. The faces no photograph shows (the east wing, the north, the
// north-west and south-west faces, the court) are drawn by the same rule. The tower on the east stub is plain brick
// with a column of stair windows on its south face (panorama 40).
import { Boxes } from "../../kit/plan.js";
import {
  BACK, COURT_WALLS, FLOORS, MODULE, FOOT, FRONT_END, G_HEAD, G_SILL, HEAD, MAIN, PARAPET, PIER, PORTAL, RAIL, RED, ROOF, SILL,
  TOWER_TOP, TOWER_WALLS, WALL, WIN, pairs, pierced, wall,
} from "./common.js";

/** A window of an upper storey whose floor is at f, from a to b along w; its red panel on the left (a) or right. */
function upper(x, w, a, b, f, redLeft) {
  const p = w.p, y0 = f + SILL, y1 = f + HEAD;
  const [g0, g1] = redLeft ? [a + RED - 0.02, b + 0.02] : [a - 0.02, b - RED + 0.02];
  if (redLeft) x.add("frameRed", p, w, a - 0.02, a + RED, -0.5, -0.12, y0 - 0.03, y1 + 0.03);
  else x.add("frameRed", p, w, b - RED, b + 0.02, -0.5, -0.12, y0 - 0.03, y1 + 0.03);
  x.add("glass", p, w, g0, g1, -0.44, -0.4, y0 - 0.02, y1 + 0.02);
  const m = (g0 + g1) / 2;
  x.add("iron", p, w, m - 0.04, m + 0.04, -0.39, -0.33, y0 - 0.04, y1 + 0.04);
  x.add("iron", p, w, g0 + 0.01, g1 - 0.01, -0.39, -0.33, f + RAIL - 0.03, f + RAIL + 0.03);
  x.add("paint", p, w, g0 + 0.05, g1 - 0.05, -0.26, -0.22, y0 + 0.02, f + RAIL);
  x.add("screenGrey", p, w, a - 0.08, b + 0.08, -0.1, 0.45, y1 + 0.03, y1 + 0.16);
}

/** A window of the ground storey (floor at f), from a to b: a pale stone surround a little proud of the brick. */
function lower(x, w, a, b, f) {
  const p = w.p, y0 = f + G_SILL, y1 = f + G_HEAD;
  x.add("claddingPale", p, w, a - 0.15, a + 0.03, -0.05, 0.08, y0 - 0.15, y1 + 0.15);
  x.add("claddingPale", p, w, b - 0.03, b + 0.15, -0.05, 0.08, y0 - 0.15, y1 + 0.15);
  x.add("claddingPale", p, w, a + 0.03, b - 0.03, -0.05, 0.08, y1 - 0.03, y1 + 0.15);
  x.add("claddingPale", p, w, a + 0.03, b - 0.03, -0.05, 0.08, y0 - 0.15, y0 + 0.03);
  x.add("glass", p, w, a - 0.02, b + 0.02, -0.36, -0.32, y0 - 0.02, y1 + 0.02);
  const m = (a + b) / 2;
  x.add("iron", p, w, m - 0.04, m + 0.04, -0.31, -0.26, y0 - 0.04, y1 + 0.04);
  x.add("iron", p, w, a + 0.01, b - 0.01, -0.31, -0.26, y1 - 0.75, y1 - 0.69);
  x.add("screenGrey", p, w, a - 0.2, b + 0.2, 0.0, 0.4, y1 + 0.16, y1 + 0.28);
}

/** A window of the tower's stair, from a to b, y0 to y1: dark glass in a frame of three panes. */
function slot(x, w, a, b, y0, y1) {
  const p = w.p;
  x.add("glass", p, w, a - 0.02, b + 0.02, -0.36, -0.32, y0 - 0.02, y1 + 0.02);
  for (const y of [y0 + (y1 - y0) / 3, y0 + (2 * (y1 - y0)) / 3]) x.add("iron", p, w, a + 0.01, b - 0.01, -0.31, -0.26, y - 0.03, y + 0.03);
}

/**
 * One face of the main block along w from s0 to s1. `cs`: the pairs' centres (by default centred); `skip(c, i)`: true
 * where storey i has no windows in the pair at c; `holes`: more openings in the brick.
 */
function face(x, w, { s0 = 0, s1 = w.l, cs = null, skip = () => false, holes = [] } = {}) {
  const centres = cs ?? pairs(s0, s1);
  const open = [];
  FLOORS.forEach((f, i) => {
    for (const c of centres) {
      if (skip(c, i)) continue;
      open.push({ a: c - PIER / 2 - WIN, b: c - PIER / 2, f, i, left: true });
      open.push({ a: c + PIER / 2, b: c + PIER / 2 + WIN, f, i, left: false });
    }
  });
  const cut = open.map(({ a, b, f, i }) => (i === 0 ? [a, b, f + G_SILL, f + G_HEAD] : [a, b, f + SILL, f + HEAD]));
  pierced(x, "brickTaupe", w, s0, s1, BACK, 0, FOOT, PARAPET, [...cut, ...holes]);
  for (const o of open) (o.i === 0 ? lower(x, w, o.a, o.b, o.f) : upper(x, w, o.a, o.b, o.f, o.left));
}

export function walls(b) {
  const x = new Boxes();
  const F = WALL.front, pm = (PORTAL.s0 + PORTAL.s1) / 2;
  // the front: the pairs through the portal's middle (panorama 40: two pairs over it); none in its two storeys
  face(x, F, { s1: F.l - FRONT_END, cs: pairs(0, F.l - FRONT_END, { anchor: pm - MODULE / 2 }), skip: (c, i) => i < 2 && c > PORTAL.s0 && c < PORTAL.s1 });
  // the short return where the front ends against the tower
  const ret = wall(MAIN[1], MAIN[2]);
  x.add("brickTaupe", ret.p, ret, 0, ret.l, BACK, 0, FOOT, PARAPET);
  for (const k of ["east", "north", "nw", "sw"]) face(x, WALL[k]);
  for (const w of COURT_WALLS) face(x, w);
  // the tower: its south face with a column of stair windows in a brick skin 0.5 m thick (its core stands just behind),
  // begun 0.65 m from its acute west corner (T0), which body.js fills; its other faces are the core's plain brick
  const south = TOWER_WALLS[0];
  const m = south.l / 2 + 0.3, half = 0.75;
  const levels = [...FLOORS, ROOF].map((f) => [f + 0.9, f + 3.1]);
  pierced(x, "brickTaupe", south, 0.65, south.l, -0.5, 0, FOOT, TOWER_TOP, levels.map(([y0, y1]) => [m - half, m + half, y0, y1]));
  for (const [y0, y1] of levels) slot(x, south, m - half, m + half, y0, y1);
  x.flush(b);
}
