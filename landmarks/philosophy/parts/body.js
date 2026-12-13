// The body: the cores of the main block and the tower (solids of the grey brick that the walls' openings show at
// their backs), and the flat roofs, each a grey roof inside a pale coping. No reference shows a roof from above;
// panorama 40 shows the front's top and the tower's as plain brick edges with a thin pale line.
import { Boxes, prism } from "../../kit/plan.js";
import { COURT, COURT_WALLS, CORE, FOOT, MAIN, PARAPET, ROOF, TOWER, TOWER_TOP, TOWER_WALLS, WALL, at, insetBy, meet, wall } from "./common.js";

/** The main block's sides inset by `d`, except its side along the tower (T0 to A3), which goes `tower` into it. */
const mainBy = (d, tower) => insetBy(MAIN, MAIN.map((_, k) => (k === 2 ? tower : d)));

export function body(b) {
  prism(b, mainBy(CORE, -0.02), FOOT - 0.1, ROOF, "brickTaupe", [insetBy(COURT, COURT.map(() => CORE))]);
  // the tower's core: its own faces on the east, north and west; on the south behind the brick skin (walls.js)
  prism(b, insetBy(TOWER, [0.45, 0, 0, 0]), FOOT - 0.1, TOWER_TOP - 0.05, "brickTaupe");
  // the skin's acute west end, from T0 to where its back meets the tower's west face
  const s = TOWER_WALLS[0], w = TOWER_WALLS[3];
  const back = meet(at(s.p, s, 0, -0.5), s.t, w.p, w.t);
  prism(b, [s.p, at(s.p, s, 0.7, 0), at(s.p, s, 0.7, -0.5), back], FOOT - 0.1, TOWER_TOP - 0.05, "brickTaupe");
}

/** The roofs: the main block's flat roof a little under the parapet's back, its coping along every parapet; the
 * tower's roof inside a coping round its top. */
export function roof(b) {
  prism(b, mainBy(1.28, -0.04), ROOF - 0.08, ROOF + 0.06, "roofGrey", [insetBy(COURT, COURT.map(() => 1.28))]);
  const x = new Boxes();
  const cope = (w, s0 = 0, s1 = w.l) => x.add("claddingPale", w.p, w, s0 - 0.04, s1 + 0.04, -1.36, 0.05, PARAPET - 0.06, PARAPET + 0.1);
  cope(WALL.front, 0, WALL.front.l - 4.8);
  cope(wall(MAIN[1], MAIN[2]));
  for (const k of ["east", "north", "nw", "sw"]) cope(WALL[k]);
  for (const w of COURT_WALLS) cope(w);
  x.flush(b);
  prism(b, insetBy(TOWER, TOWER.map(() => -0.05)), TOWER_TOP - 0.06, TOWER_TOP + 0.12, "claddingPale", [insetBy(TOWER, TOWER.map(() => 0.35))]);
  prism(b, insetBy(TOWER, TOWER.map(() => 0.33)), TOWER_TOP - 0.12, TOWER_TOP + 0.03, "roofGrey");
}
