// The walls, along every side of the outline: a grey stone plinth, three storeys of grey brick with windows set
// back in them, a grey string course, and the top storey of red brick set back a little behind the grey face, its
// windows in pairs. One rule on every face (panorama 72 shows the south-west face; the others are drawn after it).
import { Boxes, wallsOf } from "../../kit/plan.js";
import { BACK, BAND, END, ENTRY, FLOORS, FOOT, GREY, GROUND, LOGGIA, MARGIN, OUTER, RED, RED_IN, RED_TOP, bays, loggiaBays, pierced } from "./common.js";

/** Which side of the outline each wall is (k: from point k to k + 1). */
export const SW = 1;

/** Whether the corner at the end of wall k is convex (the two walls' fronts meet outside). */
const turn = (a, c) => a.t[0] * c.t[1] - a.t[1] * c.t[0];

/** A window set back in a wall: its glass, a mullion (when it is a pair) and a grey sill standing proud. */
function window(x, w, a, c, y0, y1, face, pair = false) {
  x.add("glassPale", w.p, w, a, c, face - 0.28, face - 0.24, y0, y1);
  if (pair) x.add("iron", w.p, w, (a + c) / 2 - 0.05, (a + c) / 2 + 0.05, face - 0.25, face - 0.19, y0 + 0.02, y1 - 0.02);
  x.add("grey", w.p, w, a - 0.08, c + 0.08, face - 0.26, face + 0.06, y0 - 0.1, y0 + 0.03);
}

/** The loggias [[a, c], ...] in the red storey of wall w: red side walls, a red back wall with a glass door and a
 * window in it, and a solid grey parapet across the front. The core is cut back behind them (body.js). */
function loggias(x, w, lg) {
  const back = -LOGGIA.depth, y0 = BAND[1], y1 = RED_TOP;
  x.add("brick", w.p, w, lg[0][0] - 0.3, lg.at(-1)[1] + 0.3, back - 0.12, back + 0.03, y0 - 0.03, y1);
  for (const [a, c] of lg) {
    x.add("brick", w.p, w, a - 0.3, a, back, BACK - 0.04, y0 - 0.03, y1);
    x.add("brick", w.p, w, c, c + 0.3, back, BACK - 0.04, y0 - 0.03, y1);
    const m = a + (c - a) * 0.42;
    x.add("glassPale", w.p, w, a + 0.35, m - 0.1, back + 0.02, back + 0.07, y0 + 0.05, y0 + 2.5);
    x.add("glassPale", w.p, w, m + 0.1, c - 0.35, back + 0.02, back + 0.07, y0 + 0.95, y0 + 2.5);
    x.add("iron", w.p, w, m - 0.1, m + 0.1, back + 0.02, back + 0.1, y0 + 0.03, y0 + 2.55);
  }
  // the parapet runs on across the piers' feet
  x.add("grey", w.p, w, lg[0][0] - 0.3, lg.at(-1)[1] + 0.3, -0.45, -0.03, y0 - 0.02, y0 + LOGGIA.rail);
}

export function walls(b) {
  const x = new Boxes();
  const ws = wallsOf(OUTER), n = ws.length;
  ws.forEach((w, k) => {
    const convex0 = turn(ws[(k + n - 1) % n], w) < 0, convex1 = turn(w, ws[(k + 1) % n]) < 0;
    // at a convex corner it runs on round the other wall's face; at a concave one into the other wall's solid
    const ext = (proud) => [convex0 ? -proud : -0.3, convex1 ? w.l + proud : w.l + 0.3];
    const sw = k === SW;

    // the grey storeys' windows: a row a storey, by bays, none in the south-west face's blank end
    const span = [MARGIN, w.l - (sw ? END + 0.6 : MARGIN)];
    const holes = [];
    const lights = [];
    for (const c of bays(...span)) {
      if (sw && c + GROUND.w / 2 > ENTRY.s0 - 0.8 && c - GROUND.w / 2 < ENTRY.s1 + 0.8) {
        // over the entrance the windows stand in its bays
      } else {
        holes.push([c - GROUND.w / 2, c + GROUND.w / 2, FLOORS[0] + GROUND.sill, FLOORS[0] + GROUND.head]);
      }
      for (const f of FLOORS.slice(1)) holes.push([c - GREY.w / 2, c + GREY.w / 2, f + GREY.sill, f + GREY.head]);
    }
    if (sw) holes.push([ENTRY.s0, ENTRY.s1, FOOT - 1, FLOORS[1] - 0.25]);
    pierced(x, "brickTaupe", w, 0, w.l, BACK, 0, FOOT, BAND[0], holes);
    for (const [a, c, y0, y1] of holes) if (y0 > FOOT) window(x, w, a, c, y0, y1, 0);

    // the plinth: grey stone to the ground floor, a little proud (not across the entrance)
    const [p0, p1] = ext(0.08);
    if (sw) {
      x.add("grey", w.p, w, p0, ENTRY.s0 + 0.3, BACK - 0.02, 0.08, FOOT - 0.02, FLOORS[0]);
      x.add("grey", w.p, w, ENTRY.s1 - 0.3, p1, BACK - 0.02, 0.08, FOOT - 0.02, FLOORS[0]);
    } else x.add("grey", w.p, w, p0, p1, BACK - 0.02, 0.08, FOOT - 0.02, FLOORS[0]);

    // the string course under the red storey
    const [b0, b1] = ext(0.15);
    x.add("grey", w.p, w, b0, b1, BACK + 0.02, 0.15, BAND[0], BAND[1]);

    // the red storey, set back behind the grey face: at a convex corner it stops short of the other wall's red face,
    // at a concave one it runs on to meet it
    const r0 = convex0 ? RED_IN : -RED_IN, r1 = convex1 ? w.l - RED_IN : w.l + RED_IN;
    const lg = sw ? loggiaBays(w.l) : [];
    const redHoles = bays(MARGIN, w.l - MARGIN).filter((c) => !(sw && c < LOGGIA.s1)).map((c) => [c - RED.w / 2, c + RED.w / 2, RED.sill, RED.head]);
    pierced(x, "brick", w, r0, r1, BACK - 0.05, -RED_IN, BAND[1], RED_TOP, [...redHoles, ...lg.map(([a, c]) => [a, c, BAND[1] - 1, RED_TOP + 1])]);
    for (const [a, c, y0, y1] of redHoles) window(x, w, a, c, y0, y1, -RED_IN, true);
    if (lg.length) loggias(x, w, lg);
  });
  x.flush(b);
}
