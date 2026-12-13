// The two long wings and the east building: five storeys of brick on the court's rule (facade.js), a dark core
// behind the faces, a flat roof behind the parapet. The north wing's deck storey stands open on piers over deck G
// (panorama 47); the east building's two lower storeys are set back behind piers on its north and east faces
// (panorama 26); the south wing stands open over the sunken garden and in the passage under its name (panoramas
// 47, 34); its west block's east face holds the low entrance hall (halls.js).
import { Boxes, inset, prism, wallsOf } from "../../kit/plan.js";
import {
  A_EAST, A_EAST_BASE, A_WEST, B_EAST, B_WEST, C, BASE, CORE, EAVES, FOOT, HALL, RECESS, SKIN, XE, insetSides,
} from "./common.js";
import { brickFace, ends } from "./facade.js";

/** Where a wall reaches x: its s. */
const sAt = (W, x) => (x - W.p[0]) / W.t[0];
/** A stretch of a wall between two x, as [s0, s1] in order. */
const span = (W, x0, x1) => [sAt(W, x0), sAt(W, x1)].sort((a, b) => a - b);
const openAt = (W, x0, x1, k) => { const [s0, s1] = span(W, x0, x1); return { s0, s1, k }; };

/** The faces of a piece: `skip` the walls drawn by no face (cuts inside the building); `o(k, W)` each wall's options. */
function faces(bx, plan, skip, o = () => ({})) {
  const walls = wallsOf(plan);
  walls.forEach((W, k) => {
    if (skip.includes(k)) return;
    // trim1: the wall stops short of its end, where the next wall's skin takes the corner
    // trim0: it starts that much in from its first corner
    const x = o(k, W), t0 = x.trim0 ?? 0, t1 = x.trim1 ?? 0;
    const V = t0 || t1 ? { ...W, p: [W.p[0] + W.t[0] * t0, W.p[1] + W.t[1] * t0], l: W.l - t0 - t1 } : W;
    brickFace(bx, V, { ...ends(walls, k), ...x });
  });
  return walls;
}

/** The plan moved in by d, but not at the cuts (walls `cuts`), where the next piece goes on. */
const within = (plan, d, cuts) => insetSides(plan, plan.map((_, k) => (cuts.includes(k) ? 0 : d)));

/** The roof slab, inside the parapet, and the dark core behind the faces. */
function body(b, plan, cuts = [], y0 = FOOT + 0.1, y1 = EAVES) {
  prism(b, within(plan, CORE, cuts), y0, y1 - 0.3, "void");
  prism(b, within(plan, SKIN - 0.02, cuts), y1 - 0.25, y1, "roofGrey");
}

/** The outer faces, towards the roads, are pale warm tile with single deep windows (panoramas 77, 26 and 81);
 * the faces on the courts and the gaps between the wings are dark brick on the court's rule. */
const PALE = { mat: "stoneWarm", punched: true };

export function wings(b) {
  const bx = new Boxes();
  // The north wing, west of x 10. Its deck storey (the second) stands open on piers from x -89 to its notch at
  // x -64, through to the north face (panorama 47, bearing 0: trees seen through it). Its street storey stands
  // open east of bridge D, to the east building (panorama 46, bearing 0).
  faces(bx, A_WEST, [4], (k, W) => {
    if (k === 0) return { ext0: 0, trim0: SKIN + 0.15 };
    if (k === 1) return { open: [openAt(W, -89, -64.3, 1)] };
    if (k === 3) return { open: [openAt(W, -24, XE, 0)] };
    if (k === 5) return { open: [openAt(W, -89, -64.3, 1)], ext0: 0, ...PALE };
    return {};
  });
  body(b, A_WEST, [4]);
  // The east building: three storeys on the outline over a base set back on its east and north faces.
  // (where the pale faces meet brick ones, only one of the two runs past the corner)
  const upper = faces(bx, A_EAST, [7], (k) => [{}, {}, {}, { ext1: 0, trim1: SKIN }, PALE,
    { k0: 2, foot: BASE - 0.25, ...PALE }, { k0: 2, foot: BASE - 0.25, ...PALE, ext1: 0 }][k]);
  faces(bx, A_EAST_BASE, [0, 1, 2, 3, 4, 7], (k) => ({ k1: 1, top: BASE - 0.15, ...PALE, ...(k === 5 ? { ext0: 0 } : { ext1: 0 }) }));
  prism(b, within(A_EAST, CORE, [7]), BASE, EAVES - 0.3, "void");
  prism(b, within(A_EAST_BASE, CORE, [7]), FOOT + 0.1, BASE - 0.2, "void");
  prism(b, inset(A_EAST, 0.1), BASE - 0.2, BASE, "claddingPale");
  prism(b, within(A_EAST, SKIN - 0.02, [7]), EAVES - 0.25, EAVES, "roofGrey");
  // the piers under the overhang, on the outline's line, and the recess's west end
  for (const W of [upper[5], upper[6]]) {
    const n = Math.max(1, Math.round(W.l / 7.8));
    for (let j = 0; j <= n; j++) {
      const s = (W.l * j) / n;
      if (j === n && W === upper[6]) continue;
      bx.add("stoneWarm", W.p, W, Math.max(-0.1, s - 0.45), Math.min(W.l + 0.1, s + 0.45), -0.9, 0, FOOT, BASE - 0.15);
    }
  }
  const N = upper[6];
  bx.add("stoneWarm", N.p, N, N.l - 0.6, N.l, -RECESS - 0.2, 0, FOOT + 0.02, BASE - 0.1);

  // The south wing and the west block. The street storey stands open over the sunken garden (x -92 to -59,
  // panorama 47 looking east), in the passage under the name (x -157 to -137, panorama 34 looking south) and at
  // the north end of the east face (panorama 46, bearing 210).
  faces(bx, B_EAST, [3], (k, W) => {
    if (k === 0) return PALE;
    if (k === 1) {
      const s = W.l;
      return { open: [{ s0: s * 0.45, s1: s, k: 0 }], ext0: 0, trim0: SKIN + 0.15 };
    }
    if (k === 2) return { open: [openAt(W, -92.2, -59.1, 0), openAt(W, -157, -137, 0)] };
    return {};
  });
  body(b, B_EAST, [3]);
  // the west block: the face over the hall begins above the hall's roof
  faces(bx, B_WEST, [3], (k) => (k === 7 ? { k0: 3, foot: HALL.top - 0.3, ext0: 0, ext1: 0, trim1: SKIN + 0.15 }
    : k === 8 ? { ...PALE, ext0: 0 } : [0, 1, 2].includes(k) ? PALE : {}));
  body(b, B_WEST, [3]);
  // C: a wing of five storeys from the west block to the south wing, a portal two storeys high through its
  // middle (panorama 34, bearing 232); its two ends lie against the wings
  faces(bx, C, [1, 3], (k, W) => ({ open: [0, 1].map((f) => ({ s0: W.l * 0.35, s1: W.l * 0.65, k: f })), piers: 20 }));
  body(b, C);
  bx.flush(b);
}

