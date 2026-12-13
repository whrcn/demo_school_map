// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
import { frameOf } from "../../kit/plan.js";

/** The unit's centre on the campus map (public/data/nju/campus.json, RELATION-9602131), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-344.1, 137];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 生命科学学院 (RELATION-9602131); the map's block is 10 m high (estimated, not measured)
  "RELATION-9602131": { outer: [[-23.3, -18.5], [-14.2, 26.1], [23.3, 18.6], [14.2, -26.1]], holes: [[[-10.6, -7.0], [-6.9, 10.8], [11.0, 7.2], [7.3, -10.6]]], mapHeight: 10 },
  // B: 生命科学学院 (RELATION-9602130); the map's block is 10 m high (estimated, not measured)
  "RELATION-9602130": { outer: [[8.9, -52.0], [-0.3, -96.9], [-37.7, -89.3], [-28.5, -44.4]], holes: [[[-7.6, -80.9], [-25.0, -77.4], [-21.5, -60.2], [-4.0, -63.7]]], mapHeight: 10 },
  // C: 生命科学学院 (WAY-188139262); the map's block is 10 m high (estimated, not measured)
  "WAY-188139262": { outer: [[44.2, -8.8], [34.4, -57.2], [24.1, -55.1], [19.5, -77.9], [4.2, -74.8], [8.9, -52.0], [-1.1, -50.0], [4.2, -24.1], [14.2, -26.1], [18.7, -3.6]], holes: [], mapHeight: 10 },
  // D: 生命科学学院 (WAY-188139266); the map's block is 6.5 m high (estimated, not measured)
  "WAY-188139266": { outer: [[76.6, -65.8], [78.1, -58.7], [62.8, -55.7], [61.4, -62.7], [51.7, -60.7], [55.6, -41.9], [90.8, -49.0], [87.0, -67.9]], holes: [], mapHeight: 6.5 },
};

/** The four outlines by letter. A is the south block round a court, B the north block round a court (the two
 * grey blocks, mirror images of each other about the entrance court between them), C the red brick block that
 * joins them on the east and fronts the entrance court with the school's main entrance, D a low wing to the east. */
export const A = RINGS["RELATION-9602131"], B = RINGS["RELATION-9602130"], C = RINGS["WAY-188139262"], D = RINGS["WAY-188139266"];

/** A point moved along a wall's frame: s along it, d out of it. */
export const at = (p, f, s, d) => [p[0] + f.t[0] * s + f.n[0] * d, p[1] + f.t[1] * s + f.n[1] * d];
/** The wall from p to q with its frame: along it (t), out of the building (n), its length (l). */
export const wall = (p, q) => ({ p, q, ...frameOf(p, q) });
/** How far along wall w the point r lies (its foot on the wall's line). */
export const along = (w, r) => (r[0] - w.p[0]) * w.t[0] + (r[1] - w.p[1]) * w.t[1];

/** A closed plan with each side moved inward by its own distance (d[k] for the side from point k to k + 1):
 * each point where its two moved sides meet. */
export function insetBy(plan, d) {
  const n = plan.length;
  const line = (k) => {
    const p = plan[k], q = plan[(k + 1) % n], f = frameOf(p, q);
    return { p: [p[0] - f.n[0] * d[k], p[1] - f.n[1] * d[k]], t: f.t };
  };
  return plan.map((_, k) => {
    const a = line((k + n - 1) % n), b = line(k);
    const den = a.t[0] * b.t[1] - a.t[1] * b.t[0];
    if (Math.abs(den) < 1e-9) return b.p;
    const s = ((b.p[0] - a.p[0]) * b.t[1] - (b.p[1] - a.p[1]) * b.t[0]) / den;
    return [a.p[0] + a.t[0] * s, a.p[1] + a.t[1] * s];
  });
}

/** A court's ring turned to go clockwise on the map, so that a wall's frame points out of the building, into the
 * court. */
export const courtRing = (hole) => [...hole].reverse();

// ---- heights, metres above the ground at the door (y = 0); all estimated ---------------------------------
/** The walls go down to here. `pack.py ground` at the door (12.9, 23.7), the foot of the steps of A's south
 * entrance: the map's ground under the outlines is from 5.9 m below the door's (A's west corner) to 2.1 m above
 * it (D's east corner), so FOOT is at most -6.5. */
export const FOOT = -6.5;

/** The ground floor stands a flight of steps over the paving south of A (panorama 66: about 1 m of steps). */
export const FLOOR = 0.9;
/** A and B: five storeys, counted on B's west and south faces and A's north face (panorama 86) and on A's south
 * face (panorama 66): a ground storey and four over it. Storey heights fit a laboratory block: 4.7 m for the
 * ground storey, 4.4 m above. Checked by angles: panorama 86 (its place fitted to four corners of the outlines,
 * about 25 m west of its recorded place, its heading 11 degrees off) reads B's south-west corner's top 25 to 28 m
 * over the road at 30 m and A's north-west corner's 27.5 m at 23 m, the road there some 2 to 3 m under the
 * ground floor; the floor slabs on B's south face about 4.0 m apart. Panorama 66 (fitted about 16 m east of its
 * recorded place, its heading 17 degrees off) reads A's south-east corner's top at +33.6 degrees and its ground
 * floor near +2 degrees: five storeys of 4.3 to 4.4 m fit at about 34 m. Drawn from the fitted places, the model's tops
 * stand within about a degree of both panoramas' (a metre or two); panorama 86 sees B's top about 5 m over C's. */
export const FLOORS = [FLOOR, 5.6, 10.0, 14.4, 18.8];
/** The roof's slab (the last storey's ceiling) and the parapet's top: a plain band about 1.4 m tall over the top
 * floor slab (panorama 86, B's south-west corner and A's north-west corner). */
export const ROOF = 23.2, TOP = 24.6;

/** C: four storeys on the same floors (panorama 66: four rows of windows on its south face; panorama 86: three
 * over the entrance landing, which is level with the second floor, and a lower storey behind the grand stair).
 * Panorama 86 reads its parapet about 5 m under B's (22 m over the road at 51 m, where B's is 25 to 28 m). */
export const C_FLOORS = FLOORS.slice(0, 4);
export const C_ROOF = 18.8, C_TOP = 19.9;

/** D: no photograph shows it (trees hide it from panoramas 66 and 22). Drawn as two storeys after the map's own
 * block (6.5 m, a rule of thumb), with A's floors. */
export const D_FLOORS = FLOORS.slice(0, 2);
export const D_ROOF = 10.0, D_TOP = 10.9;

// ---- the grey blocks' faces (panoramas 86 and 66) --------------------------------------------------------
/** The wall behind the windows stands CORE behind the outline; the floor slabs and the square fins between the
 * windows stand out to the outline (panorama 86's close views of B's south face and A's north face: deep
 * windows between proud slabs and fins). */
export const CORE = 1.0;
/** One window a bay, BAY wide (B's south face: about nine bays over its 28 m), with fins FIN wide between. */
export const BAY = 3.1, FIN = 0.55;
/** At one corner of each outer face, a plain wall of fine grey tiles PANEL wide from the ground to the parapet
 * (panorama 86: about 12 m on A's west face at its north end, about 13 m on B's west face at its south end). On
 * A it is at the start of each face going round anticlockwise on the map, on B at the end: the two blocks are
 * mirror images about the entrance court. */
export const PANEL = 12;

// ---- C's faces (panoramas 86 and 66) -------------------------------------------------------------------
/** Red brick with punched windows: one window a bay of C_BAY (C's south face: about nine windows over its
 * 26 m), each WIN wide with a white frame. */
export const C_BAY = 2.9, WIN = 1.8;
/** The brick's face is the outline; the glass stands BRICK behind it. */
export const BRICK = 0.35;

/** The main entrance on C's west face, fronting the entrance court (panorama 86, close view): PORTAL.w wide with
 * its middle PORTAL.s from C's corner by B (bearings fitted to the face's ends); four square pale grey piers
 * PORTAL.pier wide (side bays PORTAL.side wide, a wide middle bay) from the landing at the second floor to a beam
 * at PORTAL.beam, the outer two on up to a top beam over the red parapet; the wall behind them set back
 * PORTAL.recess. The grand stair before it is outside the outline and not drawn. */
export const PORTAL = { s: 12.9, w: 13.0, pier: 1.0, side: 1.7, beam: 13.4, top: 21.0, recess: 1.4 };

/** A's south entrance (panorama 66): the ground storey set back behind square piers from A_ENTRY[0] to
 * A_ENTRY[1] metres along the south face from its west corner, a flight of steps across its front (outside the
 * outline, not drawn). */
export const A_ENTRY = [2.5, 28.5];
export const A_RECESS = 3.2;
