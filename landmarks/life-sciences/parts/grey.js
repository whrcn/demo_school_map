// The grey blocks' faces (A, B, and D by the same rule), drawn along the outline's own lines. Each outer face of
// A and B is a plain wall of fine grey tiles at one corner (the PANEL) and, along the rest, a grid of deep windows:
// at each floor a slab standing out to the outline, between the slabs square fins one a bay, a window in each bay
// set back in the wall behind them (panorama 86's views of B's west and south faces and A's west and north
// faces; panorama 66's of A's south face). The courts' faces, and D, which nothing shows, follow the same rule
// with no panel.
import { Boxes } from "../../kit/plan.js";
import {
  A, A_ENTRY, A_RECESS, B, BAY, C, C_ROOF, CORE, D, D_FLOORS, D_ROOF, D_TOP, FIN, FLOORS, FOOT, PANEL, ROOF, TOP,
  along, courtRing, wall,
} from "./common.js";

/** A window's sill over its floor, and how far under the next floor its head stands. */
const SILL = 0.9, HEAD = 0.9;
/** The slabs: from SLAB[0] under the floor to SLAB[1] over it. */
const SLAB = [0.25, 0.15];
/** The fins stand FIN_BACK short of the slabs' fronts; the fins at a face's ends are END wide (to clear the
 * next face's recess at a corner). */
const FIN_BACK = 0.25, END = CORE + 0.1;

/**
 * The deep grid of one wall w from s0 to s1 along it, from y0 to the parapet's top `top`: slabs at the floors and
 * at the roof, fins between bays, a window a bay in each storey. `panel`: [at start, at end] metres of plain wall.
 * `fine`: mullion and transom in each window. `entry`: [a, b] along the wall where the ground storey is set back
 * behind piers (A's south entrance).
 */
function grid(x, w, { s0 = 0, s1 = w.l, y0 = FOOT, floors = FLOORS, roof = ROOF, top = TOP, panel = [0, 0], fine = true, entry = null }) {
  const a = s0 + panel[0], b = s1 - panel[1];
  // the plain panels, the full height
  if (panel[0] > 0) x.add("renderGrey", w.p, w, s0, a, -(CORE + 0.1), 0, y0, top);
  if (panel[1] > 0) x.add("renderGrey", w.p, w, b, s1, -(CORE + 0.1), 0, y0, top);
  if (b - a < 2) return;
  // the parapet over the roof slab, and the plinth under the ground storey
  x.add("renderGrey", w.p, w, a, b, -(CORE + 0.3), 0, roof - SLAB[0], top);
  const levels = [...floors, roof];
  const free = (u, v) => (entry ? [[u, Math.min(v, entry[0])], [Math.max(u, entry[1]), v]].filter(([p, q]) => q - p > 0.05) : [[u, v]]);
  for (const [u, v] of free(a, b)) x.add("renderGrey", w.p, w, u, v, -(CORE + 0.05), 0, y0, levels[0] + SLAB[1]);
  // the bays: an end fin at each end, n bays between
  const n = Math.max(1, Math.round((b - a - 2 * END + FIN) / BAY)), bay = (b - a - 2 * END + FIN) / n;
  const fins = [[a, a + END]];
  for (let j = 1; j < n; j++) { const c = a + END - FIN / 2 + j * bay; fins.push([c - FIN / 2, c + FIN / 2]); }
  fins.push([b - END, b]);
  for (let k = 0; k < floors.length; k++) {
    const f = levels[k], g = levels[k + 1];
    // the slab over this storey (the roof's slab is under the parapet)
    if (k + 1 < floors.length) x.add("renderGrey", w.p, w, a, b, -(CORE + 0.05), 0, g - SLAB[0], g + SLAB[1]);
    const lo = f + SLAB[1], hi = g - SLAB[0];
    for (let j = 0; j < fins.length; j++) {
      const [u, v] = fins[j];
      const inEntry = k === 0 && entry && v > entry[0] && u < entry[1];
      if (!inEntry) x.add("renderGrey", w.p, w, u, v, -(CORE + 0.05), -FIN_BACK, lo - 0.02, hi + 0.02);
      if (j + 1 === fins.length || inEntry) continue;
      const p = v, q = fins[j + 1][0];
      if (k === 0 && entry && q > entry[0] && p < entry[1]) continue;
      // the window: glass a little proud of the wall behind, its ends inside the fins
      const sill = f + SILL, head = g - HEAD;
      x.add("glass", w.p, w, p - 0.02, q + 0.02, -(CORE + 0.02), -(CORE - 0.05), sill, head);
      if (fine) {
        const m = (p + q) / 2, t = sill + 0.7 * (head - sill);
        x.add("iron", w.p, w, m - 0.04, m + 0.04, -(CORE - 0.03), -(CORE - 0.09), sill + 0.01, head - 0.01);
        x.add("iron", w.p, w, p + 0.01, q - 0.01, -(CORE - 0.03), -(CORE - 0.1), t - 0.04, t + 0.04);
        // a light sill under the window
        x.add("grey", w.p, w, p, q, -(CORE + 0.04), -(CORE - 0.12), sill - 0.12, sill + 0.01);
      }
    }
  }
  // the entrance: square piers on the outline two bays apart, the glazed wall set back behind them, a floor
  if (entry) {
    const [u, v] = entry, hi = levels[1] - SLAB[0];
    const m = Math.max(1, Math.round((v - u) / (2 * BAY)));
    for (let i = 0; i <= m; i++) {
      const c = u + 0.45 + (i * (v - u - 0.9)) / m;
      x.add("renderGrey", w.p, w, c - 0.45, c + 0.45, -0.95, -0.05, FOOT, hi + 0.02);
    }
    x.add("renderGrey", w.p, w, u - 0.05, v + 0.05, -(A_RECESS + 0.1), -0.02, FOOT, levels[0]);
    x.add("glass", w.p, w, u, v, -(A_RECESS + 0.02), -(A_RECESS - 0.05), levels[0] + 0.02, hi - 0.6);
    const k = Math.max(2, Math.round((v - u) / 1.6));
    for (let i = 1; i < k; i++) {
      const s = u + (i * (v - u)) / k;
      x.add("iron", w.p, w, s - 0.05, s + 0.05, -(A_RECESS - 0.03), -(A_RECESS - 0.1), levels[0] + 0.03, hi - 0.61);
    }
  }
}

/** Where wall w runs along another block's outline (from s0 to s1), that block stands to `to` high; over it,
 * the wall is plain to the parapet (nothing shows it). */
function over(x, w, s0, s1, y) {
  x.add("renderGrey", w.p, w, s0, s1, -(CORE + 0.2), 0, y, TOP);
}

export function faces(b) {
  const x = new Boxes();
  const [A0, A1, A2, A3] = A.outer, [B0, B1, B2, B3] = B.outer, Cp = C.outer;
  const C4 = Cp[4], C6 = Cp[6], C7 = Cp[7], C9 = Cp[9];
  const top = C_ROOF - 0.6;
  // A: panels at the start of each face going anticlockwise on the map
  const aw = wall(A0, A1), as = wall(A1, A2), ae = wall(A2, A3), an = wall(A3, A0);
  grid(x, aw, { panel: [PANEL, 0] });
  grid(x, as, { entry: A_ENTRY });
  const e9 = along(ae, C9), n7 = along(an, C7);
  grid(x, ae, { s1: e9, panel: [Math.min(PANEL, e9 / 2), 0] });
  over(x, ae, e9 - 0.2, ae.l, top);
  over(x, an, 0, n7 + 0.2, top);
  grid(x, an, { s0: n7 });
  // B: panels at the end of each face
  const be = wall(B0, B1), bn = wall(B1, B2), bw = wall(B2, B3), bs = wall(B3, B0);
  const e4 = along(be, C4), s6 = along(bs, C6);
  over(x, be, 0, e4 + 0.2, top);
  grid(x, be, { s0: e4, panel: [0, Math.min(PANEL, (be.l - e4) / 2)] });
  grid(x, bn, { panel: [0, PANEL] });
  grid(x, bw, { panel: [0, PANEL] });
  grid(x, bs, { s1: s6 });
  over(x, bs, s6 - 0.2, bs.l, top);
  // the courts: no reference shows them; the same grid, plainer
  for (const r of [A, B]) {
    const ring = courtRing(r.holes[0]);
    for (let k = 0; k < ring.length; k++) grid(x, wall(ring[k], ring[(k + 1) % ring.length]), { fine: false });
  }
  // D: two storeys by the same rule (no reference shows it)
  const d = D.outer;
  for (let k = 0; k < d.length; k++) {
    const w = wall(d[k], d[(k + 1) % d.length]);
    grid(x, w, { floors: D_FLOORS, roof: D_ROOF, top: D_TOP, fine: false });
  }
  x.flush(b);
}
