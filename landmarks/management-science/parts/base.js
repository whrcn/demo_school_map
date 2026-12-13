// The base: three storeys in grey granite filling the outline (163: the east face's foot, granite to the third
// storey's top, a ledge over it, a column of windows on the middle over the door and a dark slit near each side).
// Its south part, 5.5 m deep, stands out beyond the tower and has a flat roof behind a granite parapet. The west
// face is drawn like the east, without the door; the south and north faces, which no photograph shows, have two
// windows a storey under each of the tower's bays and a wide one under its middle strip.
import { Boxes, A, B, BASE_TOP, END, FL, FOOT, LONG, MID, TOWER, box, fbox } from "./common.js";

const STONE = "granite", GLASS = "glass";
/** The base's faces, (u along, d out) to (a, b), as the tower's (common.js, FACES), on the outline. */
const PF = {
  south: { len: 2 * A, ab: (u, d) => [-A + u, B + d] },
  north: { len: 2 * A, ab: (u, d) => [-A + u, -B - d] },
  east: { len: 2 * B, ab: (u, d) => [A + d, -B + u] },
  west: { len: 2 * B, ab: (u, d) => [-A - d, -B + u] },
};
/** The granite's top (under the ledge; the tower's walls start over it), the ledge, the windows in each storey. */
const TOP = BASE_TOP - 0.4, LEDGE = [BASE_TOP - 0.5, BASE_TOP + 0.1], ROWS = { door: [0, 3.4], 0: [0.9, 4.4], 1: [FL[1] + 1.0, FL[2] - 0.9], 2: [FL[2] + 1.0, FL[3] - 0.9] };
const DEEP = -0.6, GLASS_D = [-0.5, -0.3];
/** The door's opening at the foot of the east face's window column (163), drawn in entrance.js. */
export const DOOR = ROWS.door;
/** The east face's slits (163: dark slots the base's height, about 7.4 m either side of the door). */
const SLITS = [MID - 7.4, MID + 7.4].map((b) => b + B), SLIT = 0.35;

/** A face's openings: [u0, u1, rows], rows the storeys (0 to 2) that have a window there. */
function openings(name) {
  if (name === "east" || name === "west") {
    const m = MID + B, w = END.win / 2;
    const col = [m - w, m + w, name === "east" ? ["door", 1, 2] : [0, 1, 2]];
    return [...SLITS.map((c) => [c - SLIT / 2, c + SLIT / 2, "slit"]), col].sort((p, q) => p[0] - q[0]);
  }
  const out = [];
  for (const [kind, u0, u1] of LONG) {
    if (kind === "bay") {
      const w = 1.15;
      out.push([u0 + 0.25, u0 + 0.25 + w, [0, 1, 2]], [u1 - 0.25 - w, u1 - 0.25, [0, 1, 2]]);
    } else if (kind === "glazed") out.push([u0, u1, [0, 1, 2]]);
  }
  return out;
}

export function base(b) {
  const x = new Boxes();
  for (const [name, f] of Object.entries(PF)) {
    const ops = openings(name);
    let from = 0;
    for (const [u0, u1, rows] of ops) {
      fbox(x, f, STONE, from, u0, DEEP, 0, FOOT, TOP);
      fbox(x, f, GLASS, u0 - 0.05, u1 + 0.05, GLASS_D[0], GLASS_D[1], rows === "slit" ? 0.6 : rows.includes("door") ? 0.02 : 0.5, TOP - 0.3);
      if (rows === "slit") {
        fbox(x, f, STONE, u0, u1, DEEP, -0.2, FOOT, 0.6);
        fbox(x, f, STONE, u0, u1, DEEP, -0.2, TOP - 0.3, TOP);
      } else {
        // the granite between the windows of one column, from the foot to the top
        let y = FOOT;
        for (const r of ["door", 0, 1, 2]) {
          if (!rows.includes(r)) continue;
          fbox(x, f, STONE, u0, u1, DEEP, -0.2, y, ROWS[r][0]);
          y = ROWS[r][1];
        }
        fbox(x, f, STONE, u0, u1, DEEP, -0.2, y, TOP);
      }
      from = u1;
    }
    fbox(x, f, STONE, from, f.len, DEEP, 0, FOOT, TOP);
  }
  // the solid behind, the ledge round the top (163), the flat roof of the south part and its parapet
  box(x, STONE, -A + 0.55, A - 0.55, -B + 0.55, B - 0.55, FOOT - 0.1, TOP + 0.05);
  const L = 0.15;
  box(x, STONE, -A - L, A + L, -B - L, B + L, LEDGE[0], LEDGE[1]);
  box(x, "roofGrey", -A + 0.3, A - 0.3, TOWER.b1 - 1.0, B - 0.3, LEDGE[1] - 0.3, LEDGE[1] + 0.06);
  const P = BASE_TOP + 1.1;
  box(x, STONE, -A, A, B - 0.3, B, LEDGE[1] - 0.05, P);
  box(x, STONE, -A, -A + 0.3, TOWER.b1, B - 0.25, LEDGE[1] - 0.05, P);
  box(x, STONE, A - 0.3, A, TOWER.b1, B - 0.25, LEDGE[1] - 0.05, P);
  x.flush(b);
}
