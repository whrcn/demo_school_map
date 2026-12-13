// The brick body: the three upper storeys on every wall of the outline. Dark grey brick in relief (pano 57, before
// the east face): the wall's plane stands a little inside the outline, with a wide window and a slit beside it in
// each bay. Between the windows of a row a pier stands proud, up to the sill of the row above; at its foot it
// widens into a panel that lies over the window of the row below, with a red underside at that window's head.
// Every other row stands a third of a bay along, so the piers and panels weave. Above the top windows short
// panels stand at the parapet, and under the lowest row the body's foot is a band of blocks. The same rule is
// drawn on every wall: the north face and the west end show it too (panos 11 and 24); the court's faces and the
// south end, which are seen only in part, are drawn after them.
import { Boxes } from "../../kit/plan.js";
import { BASE, FLOORS, GLASS_IN, MARGIN, RELIEF, SOFFIT, THICK, TOP, WALLS, WIN, clip, rowOf } from "./common.js";

/** Whether the outline turns inward at the start of wall i (the corner in the court). */
const INWARD = WALLS.map((w, i) => {
  const v = WALLS[(i + WALLS.length - 1) % WALLS.length];
  return v.t[0] * w.n[0] + v.t[1] * w.n[1] < -0.2;
});

const sill = (r) => FLOORS[r + 2] + WIN.sill, head = (r) => sill(r) + WIN.h;

export function body(b) {
  const boxes = new Boxes(), back = -(RELIEF + THICK);
  WALLS.forEach((wall, i) => {
    const { p, l } = wall;
    const brick = (s0, s1, d0, d1, y0, y1) => boxes.add("brickTaupe", p, wall, s0, s1, d0, d1, y0, y1);
    // at the corner that turns inward (the court's), the two walls' planes go on to meet each other
    const e0 = INWARD[i] ? -(RELIEF + THICK) : 0, e1 = l + (INWARD[(i + 1) % WALLS.length] ? RELIEF + THICK : 0);
    // the wall's plane: bands between the rows of windows, and the brick between the openings of each row
    brick(e0, e1, back, -RELIEF, SOFFIT, sill(0));
    brick(e0, e1, back, -RELIEF, head(2), TOP);
    // the band at the body's foot, a little proud (pano 57)
    brick(0, l, -RELIEF - 0.05, -0.06, SOFFIT, sill(0) - 0.4);
    // where the base is brick, a window of the first storey has its head under the body's foot
    const flush = BASE[i].filter(([kind]) => kind === "flush").map(([, s0, s1]) => [s0, s1 ?? l]);
    for (let r = -1; r <= 3; r++) {
      const row = rowOf(l, r), real = r >= 0 && r <= 2;
      if (real) {
        if (r > 0) brick(e0, e1, back, -RELIEF, head(r - 1), sill(r));
        const open = [];
        for (const bay of row) {
          if (bay.window) open.push([bay.w0, bay.w1, true]);
          const s = clip(bay.slit, MARGIN, l - MARGIN, WIN.slit - 0.01);
          if (s) open.push([s[0], s[1], false]);
        }
        open.sort((a, c) => a[0] - c[0]);
        let at = e0;
        const y0 = sill(r), y1 = head(r);
        // the frames: pale metal, a little before the glass; their bars' ends go into the brick
        const f = (s0, s1, ya, yb) => boxes.add("screenSilver", p, wall, s0, s1, -GLASS_IN - 0.05, -GLASS_IN + 0.08, ya, yb);
        for (const [o0, o1, wide] of open) {
          brick(at, o0, back, -RELIEF, y0, y1);
          at = o1;
          if (wide) {
            f(o0 - 0.02, o0 + 0.06, y0 - 0.02, y1 + 0.02); f(o1 - 0.06, o1 + 0.02, y0 - 0.02, y1 + 0.02);
            f(o0, o1, y0 - 0.02, y0 + 0.06); f(o0, o1, y1 - 0.06, y1 + 0.02);
            const m = o0 + (o1 - o0) * 0.5;
            f(m - 0.03, m + 0.03, y0, y1);
            for (const k of [1, 2]) f(o0, o1, y0 + (k * WIN.h) / 3 - 0.025, y0 + (k * WIN.h) / 3 + 0.025);
          } else for (const k of [1, 2]) f(o0 - 0.02, o1 + 0.02, y0 + (k * WIN.h) / 3 - 0.025, y0 + (k * WIN.h) / 3 + 0.025);
        }
        brick(at, e1, back, -RELIEF, y0, y1);
        // the glass of the whole row, behind the wall: seen through the openings only
        boxes.add("glassPale", p, wall, 0.45, l - 0.45, -GLASS_IN - 0.12, -GLASS_IN, y0 - 0.1, y1 + 0.1);
      }
      // what stands proud at the outline: the panel at the pier's foot, then the pier
      for (const bay of row) {
        const foot = clip(bay.foot, 0, l), stem = clip(bay.stem, 0, l);
        if (foot && r >= 0) {
          const f0 = r === 0 ? SOFFIT - 0.1 : head(r - 1) + 0.1, f1 = r === 3 ? TOP : sill(r);
          brick(foot[0], foot[1], -RELIEF - 0.05, 0, f0, f1);
          // the red underside, at the head of the window below
          const red = r > 0 || flush.some(([s0, s1]) => foot[0] > s0 && foot[1] < s1);
          if (red) boxes.add("paintRed", p, wall, Math.max(0.02, foot[0] - 0.03), Math.min(l - 0.02, foot[1] + 0.03), -RELIEF - 0.03, 0.04, f0 - 0.14, f0 + 0.03);
        }
        if (stem && r <= 2) brick(stem[0], stem[1], -RELIEF - 0.05, 0, r === -1 ? SOFFIT - 0.1 : sill(r), r === 2 ? TOP : sill(r + 1));
      }
    }
  });
  boxes.flush(b);
}
