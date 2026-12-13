// The main entrance on the west front (panorama 71's close views; panorama 24 sees the school's name over it): over
// five bays the two lowest storeys open. To the south, a portal of pale grey granite, standing proud of the wall,
// a thin dark slab on its top; in it the glass doors in dark frames, a timber panel over them and a granite
// lintel. To the north, a recess two storeys tall behind a screen of dark upright bars, between granite piers.
// A landing and nine steps across the whole width. The school's name along the parapet is not drawn.
import { Boxes } from "../../kit/plan.js";
import { CORE, ENTRY, FLOOR, FLOORS, FOOT, LAND, SILL, STEP, TREAD, WALL_BACK, WEST, bays } from "./common.js";
import { WALL } from "./faces.js";

export function entrance(b) {
  const x = new Boxes();
  const w = WEST, { at } = bays(w);
  const s0 = at(ENTRY.bay0), s1 = at(ENTRY.bay1), p0 = s1 - ENTRY.portal, O = ENTRY.out;
  const add = (m, a, c, d0, d1, y0, y1) => x.add(m, w.p, w, a, c, d0, d1, y0, y1);
  // the wall over the entrance, from the portal's top and the recess's head to the third storey's first row
  add(WALL, s0 + 0.03, s1 - 0.03, WALL_BACK, 0, ENTRY.top - 0.3, FLOORS[2] + SILL + 0.02);

  // ---- the portal: two piers and a lintel of granite, the doors set back in it -----------------------------
  const PIER = 1.2;
  add("claddingPale", p0, p0 + PIER, -0.1, O, FOOT, ENTRY.top);
  add("claddingPale", s1 - PIER, s1, -0.1, O, FOOT, ENTRY.top);
  add("claddingPale", p0 + PIER - 0.05, s1 - PIER + 0.05, -0.1, O - 0.02, ENTRY.soffit, ENTRY.top - 0.02);
  // the thin dark slab on its top, standing a little farther out
  add("screenGrey", p0 - 0.3, s1 + 0.3, -0.2, O + 0.4, ENTRY.top - 0.05, ENTRY.top + 0.3);
  // in the portal: the timber panel over the doors, the doors' frames (the doors are the body's glass)
  const g0 = p0 + PIER, g1 = s1 - PIER, dTop = FLOOR + 3.15;
  add("timber", g0 - 0.03, g1 + 0.03, -(CORE + 0.05), -(CORE - 0.12), dTop, ENTRY.soffit + 0.03);
  const m = 4;
  for (let i = 0; i <= m; i++) {
    const s = g0 + ((g1 - g0) * i) / m;
    add("iron", s - 0.07, s + 0.07, -(CORE + 0.03), -(CORE - 0.08), FLOOR - 0.04, dTop + 0.02);
  }
  add("iron", g0, g1, -(CORE + 0.03), -(CORE - 0.08), dTop - 0.12, dTop + 0.01);
  add("iron", g0, g1, -(CORE + 0.03), -(CORE - 0.08), FLOOR + 2.35, FLOOR + 2.45);

  // ---- the recess: granite piers each side, a screen of dark bars between --------------------------------
  const head = ENTRY.top - 0.3;
  add("claddingPale", s0, s0 + 0.9, -0.15, 0.3, FOOT, head + 0.02);
  const r0 = s0 + 0.9, r1 = p0;
  const k = Math.round((r1 - r0) / 0.3);
  for (let i = 1; i < k; i++) {
    const s = r0 + ((r1 - r0) * i) / k;
    add("iron", s - 0.04, s + 0.04, -0.12, -0.02, FLOOR - 0.04, head + 0.04);
  }
  // a rail across the bars at each floor
  for (const h of [FLOOR + 0.1, FLOORS[1], FLOORS[1] + 3.3]) add("iron", r0 - 0.02, r1 + 0.02, -0.14, -0.06, h - 0.05, h + 0.05);

  // ---- the landing and the steps ---------------------------------------------------------------------------
  const l0 = s0 - 1.0, l1 = s1 + 3.0;
  add("smooth", l0, l1, -0.3, LAND, FOOT - 0.05, FLOOR);
  const n = Math.round(FLOOR / STEP);
  for (let i = 1; i < n; i++) add("smooth", l0 - 0.01 * i, l1 + 0.01 * i, -0.3 - 0.01 * i, LAND + i * TREAD, FOOT - 0.05 - 0.01 * i, FLOOR - i * STEP);
  x.flush(b);
}
