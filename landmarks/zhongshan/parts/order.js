// The giant order of the south front (111, 112, 109): four round columns standing up both storeys from the
// plinth, a fifth in the corner where the wing stands back, each on a square base with a plain capital; over
// them the entablature, the cornice with a row of white blocks under it, and the pediment with its raking
// cornices, the blocks along them and the small oval window in its face. The wing has its own lower cornice,
// also on white blocks.
import { Boxes } from "../../kit/plan.js";
import * as THREE from "three";
import {
  COL, CORNICE, DEPTH, EAVE, FOOT, FRIEZE, OVER, PLINTH, RIDGE, ROOF_T, SB, UF, WALLS, WING_CORNICE, WING_TOP, cylinder, plate, slope,
} from "./common.js";

const WALL = "claddingYellow", WHITE = "paint", BASE = "screenGrey", GLASS = "glass";
const MID = UF / 2;
/** The roof's top line over u (the front block's two slopes). */
const roofAt = (u) => RIDGE - (Math.abs(u - MID) * (RIDGE - EAVE)) / (MID + OVER);
const K = (RIDGE - EAVE) / (MID + OVER), VT = ROOF_T * Math.hypot(1, K); // the slope, and the roof's thickness upright

function column(b, bx, u, w) {
  // the pedestal in the plinth, the base, the shaft, the capital
  bx.box(BASE, u - 0.42, u + 0.42, FOOT - 0.05, PLINTH, w - 0.42, w + 0.42);
  bx.box(WALL, u - 0.36, u + 0.36, PLINTH - 0.05, PLINTH + 0.2, w - 0.36, w + 0.36);
  cylinder(b, WALL, u, w, COL.r + 0.06, PLINTH + 0.2, PLINTH + 0.34);
  cylinder(b, WALL, u, w, COL.r, PLINTH + 0.34, COL.top - 0.3);
  cylinder(b, WALL, u, w, COL.r + 0.06, COL.top - 0.3, COL.top - 0.16);
  bx.box(WALL, u - 0.35, u + 0.35, COL.top - 0.16, COL.top, w - 0.35, w + 0.35);
}

export function order(b) {
  const bx = new Boxes();
  for (const u of COL.us) column(b, bx, u, COL.w);
  column(b, bx, UF + 0.3, -SB + 0.05);

  // the entablature over the columns, and the cornice round the front block (south, west and east)
  bx.box(WALL, -0.05, UF + 0.05, FRIEZE[0], FRIEZE[1], -0.1, 0.4);
  bx.box(WALL, -OVER + 0.08, UF + OVER - 0.08, CORNICE[0], CORNICE[1], -0.1, 0.62);
  bx.box(WALL, -0.45, 0.05, CORNICE[0], CORNICE[1], -DEPTH - 0.1, 0);
  bx.box(WALL, UF - 0.05, UF + 0.45, CORNICE[0], CORNICE[1], -DEPTH - 0.1, 0);
  // the white blocks under the cornice, about 0.42 m apart
  const blocks = (n0, n1, put) => { const n = Math.floor((n1 - n0) / 0.42); for (let k = 0; k <= n; k++) put(n0 + ((n1 - n0) * k) / n); };
  blocks(-0.3, UF + 0.3, (u) => bx.box(WHITE, u - 0.06, u + 0.06, CORNICE[0] - 0.12, CORNICE[0] + 0.04, 0.35, 0.58));
  blocks(-DEPTH + 0.2, 0.3, (w) => bx.box(WHITE, -0.4, 0.0, CORNICE[0] - 0.12, CORNICE[0] + 0.04, w - 0.06, w + 0.06));
  blocks(-SB + 0.3, 0.3, (w) => bx.box(WHITE, UF, UF + 0.4, CORNICE[0] - 0.12, CORNICE[0] + 0.04, w - 0.06, w + 0.06));

  // the pediment: its face, with the oval window, under the raking cornices
  const below = 0.33; // how far the face's top runs under the roof's top line (into the raking cornice)
  const apex = RIDGE - below, base = CORNICE[1] - 0.02;
  const uAt = (y) => (RIDGE - below - y) / K; // half-width of the face at height y
  const hole = new THREE.Path().absellipse(MID, base + 0.75, 0.5, 0.32, 0, Math.PI * 2, false);
  plate(b, WALL, [[MID - uAt(base), base], [MID + uAt(base), base], [MID, apex]], -0.3, 0, [hole]);
  const ring = new THREE.Shape().absellipse(MID, base + 0.75, 0.6, 0.42, 0, Math.PI * 2, false);
  ring.holes.push(new THREE.Path().absellipse(MID, base + 0.75, 0.46, 0.28, 0, Math.PI * 2, true));
  b.add(new THREE.ExtrudeGeometry(ring, { depth: 0.1, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -0.04), WHITE);
  const pane = new THREE.Shape().absellipse(MID, base + 0.75, 0.55, 0.37, 0, Math.PI * 2, false);
  b.add(new THREE.ExtrudeGeometry(pane, { depth: 0.03, bevelEnabled: false, curveSegments: 20 }).translate(0, 0, -0.22), GLASS);
  b.add(new THREE.BoxGeometry(0.05, 0.64, 0.05).translate(MID, base + 0.75, -0.15), WHITE);
  // the raking cornices, under the roof's edge
  slope(b, WALL, [-OVER + 0.08, EAVE - VT + K * 0.08], [MID + 0.02, RIDGE - VT], -0.1, 0.62, 0.26);
  slope(b, WALL, [MID - 0.02, RIDGE - VT], [UF + OVER - 0.08, EAVE - VT + K * 0.08], -0.1, 0.62, 0.26);
  // the white blocks along them
  for (let k = 1; k < 15; k++) {
    for (const side of [-1, 1]) {
      const u = MID + side * (k * 0.25);
      if (Math.abs(u - MID) > MID - 0.1) continue;
      const y = roofAt(u) - VT - 0.26;
      bx.box(WHITE, u - 0.05, u + 0.05, y - 0.1, y + 0.03, -0.05, 0.42);
    }
  }

  // the wing's cornice (south, east and north), on its own row of blocks
  for (const i of [2, 3, 4]) {
    const w = WALLS[i];
    const s0 = i === 2 ? 0 : -0.4, s1 = i === 4 ? w.l : w.l + 0.4;
    bx.add(WALL, w.p, w, s0, s1, -0.05, 0.4, WING_CORNICE[0], WING_CORNICE[1]);
    const n = Math.floor((s1 - s0 - 0.5) / 0.42);
    for (let k = 0; k <= n; k++) {
      const s = s0 + 0.25 + ((s1 - s0 - 0.5) * k) / n;
      bx.add(WHITE, w.p, w, s - 0.06, s + 0.06, 0.0, 0.3, WING_TOP - 0.12, WING_TOP + 0.03);
    }
  }
  bx.flush(b);
}
