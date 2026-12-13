// The walls, drawn along the outline's own lines by one rule (panorama 84, the main front; panorama 56, the north
// face; panorama 60, the south corner): broad piers of grey brick from the foot to the top storey; between them bays
// set back, in each storey a dark grey grille over the floor, a window, a red band under the next floor, grey bands
// between; the top storey a row of windows between red piers, on a grey band and under a grey head; over it all a
// thick pale eave standing out. The faces no photograph shows (the east and west faces, the court, the wings' ends)
// are drawn by the same rule.
import { Boxes, inset, prism } from "../../kit/plan.js";
import {
  D, EAVE, EAVE_OUT, FLOORS, FOOT, FRONT, GRILLE, GROUND, HEAD, OUT, RED, RED_PIER, SC, SILL, TOP_BAND, TOP_HEAD, WALLS, baysOf, piece,
} from "./common.js";

/** The front's middle four bays, behind the gate: their ground storey is one glazed wall (panorama 84). */
export function entranceSpan() {
  const bs = baysOf(FRONT).filter(([a, b]) => Math.abs((a + b) / 2 - SC) < 7);
  return [bs[0][0], bs[bs.length - 1][1]];
}

/** One bay from a to b along w in the storey from floor f to the next floor g. */
function storey(x, w, a, b, f, g) {
  const p = w.p, A = a - 0.06, B = b + 0.06;
  x.add("screenBlack", p, w, a - 0.04, b + 0.04, D.grille[0], D.grille[1], f + 0.04, f + GRILLE);
  x.add("grey", p, w, A, B, D.bayBack, D.band, f + GRILLE - 0.03, f + SILL);
  bandsOver(x, w, A, B, g);
  windowIn(x, w, a, b, f + SILL - 0.02, g - HEAD + 0.02, D.glass, D.frame);
}

/** The grey head, the red band and the grey band over the floor g, from A to B along w. */
function bandsOver(x, w, A, B, g) {
  const p = w.p;
  x.add("grey", p, w, A, B, D.bayBack, D.band, g - HEAD, g - RED[0] + 0.03);
  x.add("frameRed", p, w, A + 0.02, B - 0.02, D.bayBack + 0.02, D.red, g - RED[0], g - RED[1]);
  x.add("grey", p, w, A, B, D.bayBack, D.band, g - RED[1] - 0.03, g + 0.07);
}

/** Glass from a to b, y0 to y1, at depths gd, with a mullion at its middle in frame depths fd. */
function windowIn(x, w, a, b, y0, y1, gd, fd) {
  const p = w.p, m = (a + b) / 2;
  x.add("glass", p, w, a - 0.045, b + 0.045, gd[0], gd[1], y0, y1);
  x.add("iron", p, w, m - 0.04, m + 0.04, fd[0], fd[1], y0 + 0.01, y1 - 0.01);
}

export function walls(b) {
  const x = new Boxes();
  const [E0, E1] = entranceSpan();
  WALLS.forEach((w, k) => {
    const bs = baysOf(k), l = w.l;
    const solids = [];
    let s = 0;
    for (const [a, c] of bs) { solids.push([s, a]); s = c; }
    solids.push([s, l]);
    const inEntrance = (a, c) => k === FRONT && a >= E0 - 1e-6 && c <= E1 + 1e-6;
    // the brick piers and the plain ends, from the foot to the top storey's band
    for (const [a, c] of solids) {
      const yb = inEntrance(a, c) ? FLOORS[1] - HEAD + 0.1 : FOOT - 0.1;
      piece(b, k, a, c, D.brickBack, 0, yb, TOP_BAND[0] + 0.05, "brickTaupe");
      // the top storey: red piers over the brick ones, red walls over the plain ends
      const y0 = TOP_BAND[1], y1 = TOP_HEAD[0];
      if (a <= 1e-6 || c >= l - 1e-6) piece(b, k, a, c, D.bayBack + 0.02, -0.08, y0 - 0.07, y1 + 0.07, "frameRed");
      else {
        piece(b, k, a, c, D.bayBack + 0.02, -0.12, y0 - 0.05, y1 + 0.05, "grey");
        const m = (a + c) / 2;
        x.add("frameRed", w.p, w, m - RED_PIER / 2, m + RED_PIER / 2, -0.5, -0.06, y0 - 0.01, y1 + 0.01);
      }
    }
    // the bays
    for (const [a, c] of bs) {
      const entrance = inEntrance(a, c);
      if (!entrance) x.add("grey", w.p, w, a - 0.06, c + 0.06, D.bayBack, D.band, FOOT - 0.05, GROUND + 0.07);
      for (let i = 0; i < 3; i++) {
        if (i === 0 && entrance) continue;
        storey(x, w, a, c, FLOORS[i], FLOORS[i + 1]);
      }
      windowIn(x, w, a, c, TOP_BAND[1] - 0.03, TOP_HEAD[0] + 0.03, [-0.56, -0.5], [-0.5, -0.44]);
    }
  });
  // the bands that run round the top storey, and the eave: rings round the whole outline, so that no corner cuts them
  prism(b, inset(OUT, -0.05), TOP_BAND[0], TOP_BAND[1], "grey", [inset(OUT, -D.bayBack)]);
  prism(b, inset(OUT, 0.1), TOP_HEAD[0], TOP_HEAD[1], "grey", [inset(OUT, -D.bayBack)]);
  prism(b, inset(OUT, -EAVE_OUT), EAVE[0], EAVE[1], "claddingPale", [inset(OUT, 1.0)]);
  // the entrance's glazed wall in the front's ground storey, in a grid of dark frames, and the bands over it
  const F = WALLS[FRONT], g = FLOORS[1];
  bandsOver(x, F, E0 - 0.06, E1 + 0.06, g);
  x.add("glass", F.p, F, E0 - 0.045, E1 + 0.045, D.glass[0], D.glass[1], GROUND - 0.03, g - HEAD + 0.02);
  const n = Math.round((E1 - E0) / 1.15);
  for (let i = 1; i < n; i++) {
    const s = E0 + ((E1 - E0) * i) / n;
    x.add("iron", F.p, F, s - 0.04, s + 0.04, D.frame[0], D.frame[1], GROUND, g - HEAD);
  }
  for (const y of [GROUND + 2.5, GROUND + 3.0]) x.add("iron", F.p, F, E0, E1, D.frame[0], D.frame[1], y - 0.04, y + 0.04);
  x.flush(b);
}

