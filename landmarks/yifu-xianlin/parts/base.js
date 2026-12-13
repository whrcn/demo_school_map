// The base: the ground and first storeys under the brick body. Three kinds of stretch (common.js, BASE): brick
// flush with the body, with windows; a recess two storeys high, glass behind upright fins (the entrance's, and
// part of the north face's); and the red podium of one storey that stands in the recess, with fins over it.
import { Boxes } from "../../kit/plan.js";
import { BAND, BASE, CEILING, EAST, ENTRANCE, FACE, FIN, FLOORS, FOOT, GROUND_FLOOR, MARGIN, PODIUM_TOP, RECESS, SOFFIT, WALLS, WIN, rowOf } from "./common.js";

/** The base's brick wall is this thick. */
const WALL = 0.5;
/** The strip of red louvres along the podium: its foot and head (pano 57: 0.7° and 6.0° at 19 m), how many
 * bars it has (about twelve, pano 57 along the east face), and the brick left at each end of a stretch. */
const STRIP = { y0: 1.85, y1: 3.6, bars: 12, end: 1.2 };

/** The stretches of wall i, with their ends in metres. */
const stretches = (i) => BASE[i].map(([kind, s0, s1]) => ({ kind, s0, s1: s1 ?? WALLS[i].l }));
/** The kind of base at the end of the wall before wall i, and at the start of the wall after it. */
const before = (i) => stretches((i + WALLS.length - 1) % WALLS.length).at(-1).kind;
const after = (i) => stretches((i + 1) % WALLS.length)[0].kind;

/** The brick stretches: wall, windows, glass, frames, and the return walls where a recess begins. The windows of
 * the first storey stand as the row under the body's lowest would, the ground's as the row under that; their
 * heads are red, as the body's are (pano 57 shows the brick beside the entrance; pano 11 the north-west corner). */
export function brickBase(b) {
  const boxes = new Boxes();
  WALLS.forEach((wall, i) => {
    const { p, l } = wall, all = stretches(i);
    all.forEach(({ kind, s0, s1 }, j) => {
      if (kind !== "flush") return;
      const brick = (a, c, d0, d1, y0, y1) => boxes.add("brickTaupe", p, wall, a, c, d0, d1, y0, y1);
      const back = -FACE - WALL;
      const rows = [-2, -1].map((r) => {
        const y0 = FLOORS[r + 2] + WIN.sill;
        return { r, y0, y1: r === -1 ? SOFFIT - 0.22 : y0 + WIN.h - 0.1, open: rowOf(l, r).filter((bay) => bay.window && bay.w0 > s0 + MARGIN && bay.w1 < s1 - MARGIN) };
      });
      brick(s0, s1, back, -FACE, FOOT, rows[0].y0);
      brick(s0, s1, back, -FACE, rows[0].y1, rows[1].y0);
      brick(s0, s1, back, -FACE, rows[1].y1, SOFFIT);
      for (const { r, y0, y1, open } of rows) {
        let at = s0;
        for (const { w0, w1 } of open) {
          brick(at, w0, back, -FACE, y0, y1);
          at = w1;
          boxes.add("glassPale", p, wall, w0 - 0.1, w1 + 0.1, -FACE - 0.32, -FACE - 0.2, y0 - 0.1, y1 + 0.1);
          const f = (a, c, ya, yb) => boxes.add("screenSilver", p, wall, a, c, -FACE - 0.25, -FACE - 0.12, ya, yb);
          f(w0 - 0.02, w0 + 0.06, y0 - 0.02, y1 + 0.02); f(w1 - 0.06, w1 + 0.02, y0 - 0.02, y1 + 0.02);
          f(w0, w1, y0 - 0.02, y0 + 0.06); f(w0, w1, y1 - 0.06, y1 + 0.02);
          const m = w0 + (w1 - w0) * 0.5;
          f(m - 0.03, m + 0.03, y0, y1);
          for (const k of [1, 2]) f(w0, w1, y0 + ((y1 - y0) * k) / 3 - 0.025, y0 + ((y1 - y0) * k) / 3 + 0.025);
          if (r === -2) boxes.add("paintRed", p, wall, w0 - 0.05, w1 + 0.05, -FACE - 0.05, -FACE + 0.04, y1 - 0.02, y1 + 0.1);
        }
        brick(at, s1, back, -FACE, y0, y1);
      }
      // where a recess begins beside the brick, a wall goes back to the glass
      if (j > 0) brick(s0, s0 + WALL, -RECESS - 0.1, -FACE, FOOT, SOFFIT);
      if (j < all.length - 1) brick(s1 - WALL, s1, -RECESS - 0.1, -FACE, FOOT, SOFFIT);
    });
  });
  boxes.flush(b);
}

/** The recesses: the floor, the fins before the glass, the band at the first floor. */
export function recesses(b) {
  const boxes = new Boxes();
  WALLS.forEach((wall, i) => {
    const { p, l } = wall;
    for (const { kind, s0, s1 } of stretches(i)) {
      if (kind === "flush") continue;
      // round a corner the fins begin where the next wall's fins stand
      const a = s0 === 0 && before(i) !== "flush" ? RECESS : s0, c = s1 === l && after(i) !== "flush" ? l - RECESS : s1;
      const entrance = i === EAST && kind === "recess";
      const n = Math.floor((c - a - 0.3) / FIN.step), first = (a + c) / 2 - (n * FIN.step) / 2;
      for (let k = 0; k <= n; k++) {
        const s = first + k * FIN.step, off = Math.abs(s - ENTRANCE.s);
        // at the entrance a brick pier stands in the middle, and the doors under the fins (parts/entrance.js)
        if (entrance && off < 0.6) continue;
        const foot = kind === "podium" ? PODIUM_TOP - 0.08 : entrance && off < ENTRANCE.doors ? BAND[0] + 0.1 : GROUND_FLOOR - 0.05;
        boxes.add("screenGrey", p, wall, s - FIN.width / 2, s + FIN.width / 2, -RECESS - 0.1, -RECESS + FIN.depth, foot, CEILING + 0.03);
      }
      if (kind !== "recess") continue;
      // the floor: at the entrance the steps come up to it
      boxes.add("grey", p, wall, s0, s1, -RECESS - 0.15, entrance ? -0.9 : -0.04, FOOT + 0.03, GROUND_FLOOR);
      boxes.add("screenGrey", p, wall, a + 0.03, c - 0.03, -RECESS - 0.12, -RECESS + FIN.depth + 0.06, BAND[0], BAND[1]);
    }
  });
  boxes.flush(b);
}

/** The red podium: red brick, one storey and a parapet, with a long strip of red louvres before dark glass
 * (pano 57 along the east face, pano 11 along the north, pano 24 at the corner between them). How long each
 * strip is and where the brick between two strips stands is not read: strips of about 10 m are drawn. */
export function podium(b) {
  const boxes = new Boxes();
  WALLS.forEach((wall, i) => {
    const { p } = wall;
    for (const { kind, s0, s1 } of stretches(i)) {
      if (kind !== "podium") continue;
      const red = (a, c, d0, d1, y0, y1) => boxes.add("brick", p, wall, a, c, d0, d1, y0, y1);
      red(s0, s1, -RECESS - 0.16, -FACE - 0.45, FOOT + 0.02, PODIUM_TOP);
      red(s0, s1, -FACE - 0.5, -FACE, FOOT + 0.02, STRIP.y0);
      red(s0, s1, -FACE - 0.5, -FACE, STRIP.y1, PODIUM_TOP);
      // the roof inside the parapet
      boxes.add("grey", p, wall, s0 + 0.25, s1 - 0.25, -RECESS - 0.08, -FACE - 0.25, PODIUM_TOP - 0.3, PODIUM_TOP - 0.25);
      // one strip the whole stretch long: pano 57 sees it unbroken from the entrance to the north-east corner,
      // and pano 24 sees it on both sides of that corner
      const a = s0 + STRIP.end, c = s1 - STRIP.end;
      red(s0, a, -FACE - 0.5, -FACE, STRIP.y0, STRIP.y1);
      boxes.add("glass", p, wall, a - 0.1, c + 0.1, -FACE - 0.6, -FACE - 0.4, STRIP.y0 - 0.1, STRIP.y1 + 0.1);
      const bar = (STRIP.y1 - STRIP.y0) / STRIP.bars;
      for (let m = 0; m < STRIP.bars; m++) {
        const y = STRIP.y0 + (m + 0.5) * bar;
        boxes.add("frameRed", p, wall, a - 0.04, c + 0.04, -FACE - 0.2, -FACE - 0.08, y - 0.035, y + 0.035);
      }
      // the posts the bars are fixed to, about 3 m apart
      const posts = Math.round((c - a) / 3);
      for (let m = 1; m < posts; m++) {
        const s = a + ((c - a) * m) / posts;
        boxes.add("frameRed", p, wall, s - 0.04, s + 0.04, -FACE - 0.26, -FACE - 0.18, STRIP.y0 - 0.03, STRIP.y1 + 0.03);
      }
      red(c, s1, -FACE - 0.5, -FACE, STRIP.y0, STRIP.y1);
    }
  });
  boxes.flush(b);
}
