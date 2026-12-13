// The east front (152, 100): two square brick towers stand either side of a recess. In the recess, three tall
// dark red doors between brick piers, a pale lintel band over them and a small tiled roof on it; over that roof
// three windows under a pale band. Each tower ends in a pale cornice and a pale gable with a round panel in it,
// under a small tiled roof whose ridge runs back. A flight of six steps between two low brick cheeks rises from
// the forecourt to the doors. The two gold characters between the upper windows are not drawn.
import { Boxes, wallsOf } from "../../kit/plan.js";
import { FOOT, FLOOR, NAVE, RECESS, TOWER, TOWER_H, DOOR, LINTEL, CANOPY, UPPER, WALL_TOP } from "./common.js";
import { HD, rect, at3, dir3, wallFacing, along, wallFace, face, beam, roofSide, PALE, STEP, UP } from "./shapes.js";

export function front(b) {
  const bx = new Boxes();
  const DW = HD - RECESS;

  // ---- the recess between the towers: doors, lintel band, upper windows, band under the main eaves ----------
  const nave = wallsOf(rect(-HD + 0.2, DW, -NAVE, NAVE)), w = wallFacing(nave, 1, 0);
  const A = (c) => along(w, DW, c);
  const a0 = Math.min(A(-TOWER.c0 - 0.2), A(TOWER.c0 + 0.2)), a1 = Math.max(A(-TOWER.c0 - 0.2), A(TOWER.c0 + 0.2));
  const doors = [-1, 0, 1].map((k) => ({ s: A(k * DOOR.step), w: DOOR.w, wins: [[FLOOR, DOOR.top, { door: DOOR.top - FLOOR - 0.06, sill: 0, lintel: 0 }]] }));
  wallFace(bx, w, a0, a1, FOOT, LINTEL[0] + 0.02, doors);
  bx.add(PALE, w.p, w, a0 - 0.04, a1 + 0.04, -0.3, 0.1, LINTEL[0], LINTEL[1]);
  const wins = [-1, 0, 1].map((k) => ({ s: A(k * UPPER.step), w: UPPER.w, wins: [[UPPER.y0, UPPER.y1, { sill: 0.08, lintel: 0.06, panes: [2, 2] }]] }));
  wallFace(bx, w, a0, a1, LINTEL[1] - 0.02, UPPER.y1 + 0.05, wins);
  bx.add(PALE, w.p, w, a0 - 0.04, a1 + 0.04, -0.3, 0.08, UPPER.y1, WALL_TOP + 0.05);

  // the small roof over the doors: a lean-to from the wall out to its eaves, its ends against the towers
  const run = CANOPY.out, rise = CANOPY.top - CANOPY.eave;
  roofSide(bx, {
    e0: [DW + run, -CANOPY.half], e: [0, 1], i: [-1, 0], L: 2 * CANOPY.half, y: CANOPY.eave,
    breaks: [0, run * 0.5, run], cap: 0, h: (u) => rise * (0.75 * (u / run) + 0.25 * (u / run) ** 2),
    lift: (s, u) => 0.12 * Math.max(0, 1 - Math.min(s, 2 * CANOPY.half - s) / 1.2) * Math.max(0, 1 - u / run), wall: run,
  });

  // ---- the towers ------------------------------------------------------------------------------------------
  for (const sg of [1, -1]) {
    const c0 = sg * TOWER.c0, c1 = sg * TOWER.c1, mid = (c0 + c1) / 2, half = (TOWER.c1 - TOWER.c0) / 2;
    const s0 = HD - TOWER.depth, tw = wallsOf(rect(s0, HD, Math.min(c0, c1), Math.max(c0, c1)));
    const fr = wallFacing(tw, 1, 0), inner = wallFacing(tw, 0, -sg), outer = wallFacing(tw, 0, sg);
    for (const x of [fr, inner, outer]) {
      bx.add("brickGrey", x.p, x, -0.02, x.l + 0.02, -0.5, 0, FOOT, TOWER_H.brick);
      // the pale cornice round its three free faces
      bx.add(PALE, x.p, x, -0.14, x.l + 0.14, -0.3, 0.12, TOWER_H.brick - 0.02, TOWER_H.brick + 0.12);
      bx.add(PALE, x.p, x, -0.08, x.l + 0.08, -0.3, 0.07, TOWER_H.brick + 0.1, TOWER_H.cornice);
    }
    // the stage over the cornice, brick at the sides, its front a pale gable
    for (const x of [inner, outer]) bx.add("brickGrey", x.p, x, 0.1, x.l - 0.1, -0.5, -0.1, TOWER_H.cornice - 0.02, TOWER_H.eave);
    bx.add(PALE, fr.p, fr, 0.08, fr.l - 0.08, -0.5, -0.04, TOWER_H.cornice - 0.05, TOWER_H.eave + 0.02);
    const g = HD - 0.04, gy = TOWER_H.eave + 0.02, gh = half - 0.08;
    face(bx, PALE, [at3(g, gy, mid - gh), at3(g, gy, mid + gh), at3(g, TOWER_H.apex, mid)], dir3(1, 0, 0));
    face(bx, PALE, [at3(g - 0.46, gy, mid - gh), at3(g - 0.46, gy, mid + gh), at3(g - 0.46, TOWER_H.apex, mid)], dir3(-1, 0, 0));
    // the round panel in the gable, standing a little out of it
    const R = TOWER_H.discR, n = 20, cy = TOWER_H.disc;
    for (const [d, r] of [[0.05, R], [0.09, R * 0.78]]) {
      const P = (k) => at3(g + d, cy + r * Math.sin((2 * Math.PI * k) / n), mid + r * Math.cos((2 * Math.PI * k) / n));
      for (let k = 0; k < n; k++) face(bx, PALE, [at3(g + d, cy, mid), P(k), P(k + 1)], dir3(1, 0, 0));
      for (let k = 0; k < n; k++) {
        const a = (2 * Math.PI * (k + 0.5)) / n;
        face(bx, PALE, [P(k), P(k + 1), at3(g + d - 0.05, P(k + 1)[1], mid + r * Math.cos((2 * Math.PI * (k + 1)) / n)), at3(g + d - 0.05, P(k)[1], mid + r * Math.cos((2 * Math.PI * k) / n))], dir3(0, Math.sin(a), Math.cos(a)));
      }
    }
    // the small roof: two slopes from eaves over the sides up to a ridge over the gable's top, running back from
    // over the gable into the main roof; the front corners turn up a little (152)
    const ov = 0.28, L = TOWER.depth + 0.3 + 0.4, R2 = half + ov, top = TOWER_H.apex + 0.12 - TOWER_H.eave + 0.1;
    const h = (u) => top * (0.8 * (u / R2) + 0.2 * (u / R2) ** 2);
    const lift = (s, u) => 0.3 * Math.max(0, 1 - s / 1.4) ** 2 * Math.max(0, 1 - u / 1.2);
    for (const k of [1, -1]) {
      roofSide(bx, {
        e0: [HD + 0.3, mid + k * R2], e: [-1, 0], i: [0, -k], L, y: TOWER_H.eave - 0.1,
        breaks: [0, R2 * 0.35, R2 * 0.7, R2], cap: 0, h, lift, wall: ov, rafters: false,
      });
      // the tiles' edge down the gable's slope
      const P = (u) => [HD + 0.32, TOWER_H.eave - 0.1 + h(u) + lift(0, u), mid + k * (R2 - u)];
      for (const [u0, u1] of [[0, R2 * 0.35], [R2 * 0.35, R2 * 0.7], [R2 * 0.7, R2]]) beam(bx, "roofDark", P(u0), P(u1), 0.22, -0.12, 0.14);
    }
    beam(bx, "roofDark", [HD + 0.32, TOWER_H.eave - 0.1 + top, mid], [HD - TOWER.depth - 0.4, TOWER_H.eave - 0.1 + top, mid], 0.32, -0.1, 0.3);
    beam(bx, "roofDark", [HD + 0.36, TOWER_H.eave - 0.1 + top, mid], [HD + 0.05, TOWER_H.eave - 0.1 + top, mid], 0.36, 0.2, 0.42);
  }

  // ---- the steps -------------------------------------------------------------------------------------------
  const N = 6, riser = FLOOR / N, tread = 0.3, sw = 4.15;
  const st = wallsOf(rect(DW - 0.1, HD + N * tread, -sw, sw)), sf = wallFacing(st, 1, 0);
  // the landing, from the doors out to the towers' faces
  const l0 = Math.min(along(sf, HD, -sw), along(sf, HD, sw)), l1 = Math.max(along(sf, HD, -sw), along(sf, HD, sw));
  bx.add(STEP, sf.p, sf, l0, l1, -(N * tread) - RECESS - 0.1, -(N - 1) * tread, -0.4, FLOOR - 0.03);
  // five steps below it, the lowest furthest out
  for (let k = 0; k < N - 1; k++) bx.add(STEP, sf.p, sf, l0, l1, -(N * tread) - 0.05, -k * tread, -0.4, (k + 1) * riser);
  // the two low brick cheeks with pale caps (152: about 1 m wide and 1.2 m high)
  for (const sg of [1, -1]) {
    const cw = wallsOf(rect(HD - 0.1, HD + N * tread + 0.15, sg > 0 ? sw - 0.05 : -sw - 1.0, sg > 0 ? sw + 1.0 : -sw + 0.05));
    const cf = wallFacing(cw, 1, 0);
    bx.add("brickGrey", cf.p, cf, 0, cf.l, -(N * tread + 0.25), 0, FOOT, 1.1);
    bx.add(PALE, cf.p, cf, -0.06, cf.l + 0.06, -(N * tread + 0.2), 0.06, 1.08, 1.24);
  }
  bx.flush(b);
}
