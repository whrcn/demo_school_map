// The main entrance in the middle of the south front (panoramas 41 and 92): a flat canopy on two square pale
// columns, its deep fascia of dark grey ribbed metal, a thinner slab running on past the fascia at both sides;
// under it the ground storey is glass, in dark frames, from the floor to the canopy; in front a platform at the
// ground floor's level with four steps across its front. The sign's characters on the fascia are not drawn.
import * as THREE from "three";
import { Boxes } from "../../kit/plan.js";
import { CANOPY, CORE, ENTRY, FLOOR, GROUND_WIN, RAMP, SLAB, STEPS, WALL } from "./common.js";

/** A solid on the wall w: the outline pts [[s, y], ...] (anticlockwise seen from outside) from d0 to d1 out. */
function profile(b, w, pts, d0, d1, material) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([s, y]) => new THREE.Vector2(s, y))), { depth: d1 - d0, bevelEnabled: false });
  const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(w.t[0], 0, w.t[1]), new THREE.Vector3(0, 1, 0), new THREE.Vector3(w.n[0], 0, w.n[1]));
  m.setPosition(w.p[0] + w.n[0] * d0, 0, w.p[1] + w.n[1] * d0);
  g.applyMatrix4(m);
  b.add(g, material);
}

export function entrance(b) {
  const x = new Boxes();
  const w = WALL.south, e = ENTRY.s;
  const cw = CANOPY.w / 2;
  // the canopy: a pale slab, the fascia round its front and ends
  x.add("claddingPale", w.p, w, e - cw + 0.05, e + cw - 0.05, -0.2, CANOPY.d - 0.1, CANOPY.y0 + 0.08, CANOPY.y1 - 0.15);
  x.add("screenGrey", w.p, w, e - cw, e + cw, CANOPY.d - 0.15, CANOPY.d, CANOPY.y0, CANOPY.y1);
  for (const s of [e - cw, e + cw - 0.15]) x.add("screenGrey", w.p, w, s, s + 0.15, -0.1, CANOPY.d - 0.05, CANOPY.y0, CANOPY.y1);
  // the thinner slab on past the fascia
  x.add("claddingPale", w.p, w, e - SLAB.w / 2, e + SLAB.w / 2, -0.25, SLAB.d, SLAB.y0, SLAB.y1);
  // the two columns, about 8 m apart, under the canopy's front
  for (const s of [e - CANOPY.cols / 2, e + CANOPY.cols / 2]) {
    x.add("claddingPale", w.p, w, s - 0.3, s + 0.3, CANOPY.d - 1.1, CANOPY.d - 0.5, FLOOR - 0.05, CANOPY.y0 + 0.1);
  }
  // the glass front's frames: posts about 1.5 m apart and a transom over the doors
  const g0 = e - ENTRY.w / 2, g1 = e + ENTRY.w / 2;
  const n = Math.round((g1 - g0) / 1.5);
  const F0 = -(CORE + 0.02), F1 = -(CORE - 0.08);
  for (let i = 0; i <= n; i++) {
    const s = g0 + (i * (g1 - g0)) / n;
    x.add("iron", w.p, w, s - 0.05 - (i === 0 ? 0.03 : 0), s + 0.05 + (i === n ? 0.03 : 0), F0, F1, FLOOR - 0.03, GROUND_WIN[1] + 0.03);
  }
  for (const y of [2.6, GROUND_WIN[1] - 0.05]) x.add("iron", w.p, w, g0, g1, F0, F1, y - 0.05, y + 0.05);
  // the platform at the ground floor's level and its steps down to the forecourt
  const sw = STEPS.w / 2, rise = FLOOR / STEPS.n;
  x.add("claddingPale", w.p, w, e - sw, e + sw, -0.6, STEPS.d, -1.2, FLOOR);
  for (let k = 1; k < STEPS.n; k++) {
    x.add("claddingPale", w.p, w, e - sw, e + sw, -0.6, STEPS.d + k * STEPS.tread, -1.2, FLOOR - k * rise);
  }
  // the ramp down east from the platform, along the wall, and its steel rail on posts
  const r0 = e + sw, r1 = r0 + RAMP.l;
  profile(b, w, [[r0, -0.3], [r1, -0.3], [r1, 0.02], [r0, FLOOR]], -0.1, RAMP.w, "claddingPale");
  const top = (s) => FLOOR + ((0.02 - FLOOR) * (s - r0)) / (r1 - r0) + 0.9;
  profile(b, w, [[r0, FLOOR + 0.86], [r1, top(r1) - 0.04], [r1, top(r1) + 0.01], [r0, FLOOR + 0.91]], RAMP.w - 0.12, RAMP.w - 0.07, "screenSilver");
  for (let k = 0; k <= 6; k++) {
    const s = r0 + 0.1 + ((r1 - 0.3 - r0) * k) / 6;
    x.add("screenSilver", w.p, w, s, s + 0.05, RAMP.w - 0.13, RAMP.w - 0.06, top(s) - 0.95, top(s) - 0.02);
  }
  x.flush(b);
}
