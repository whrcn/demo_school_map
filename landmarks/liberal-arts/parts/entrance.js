// The main entrance on the east front (panorama 72): a portal of pale stone standing out from the wall, two broad
// piers with sunk panels and a deep lintel carrying a white name board (its words are not drawn), under a hipped
// roof of dark grey tiles with a raised ridge whose ends turn up; behind it a glass wall in a dark red grid with a
// stone door frame; a stone platform three steps over the road in front.
import { Boxes, pitchedRoof } from "../../kit/plan.js";
import { A5, ENTRY, FLOORS, WALL, at } from "./common.js";

const F0 = FLOORS[0];

export function entrance(b) {
  const x = new Boxes();
  const w = WALL.east, s0 = ENTRY.s - ENTRY.w / 2, s1 = ENTRY.s + ENTRY.w / 2, out = ENTRY.out;
  const add = (m, a, c, d0, d1, y0, y1) => x.add(m, A5, w, a, c, d0, d1, y0, y1);
  // the platform and its steps
  add("claddingPale", s0 - 1.6, s1 + 1.6, 0, out + 0.4, -0.6, F0);
  for (let i = 1; i <= 3; i++) add("claddingPale", s0 - 1.6, s1 + 1.6, out + 0.4, out + 0.4 + 0.38 * i, -0.6, F0 - 0.225 * i);
  // the piers, each with a sunk panel framed on its front and a plinth
  const top = F0 + 5.8;
  for (const [a, c] of [[s0, s0 + 2.0], [s1 - 2.0, s1]]) {
    add("claddingPale", a, c, -0.3, out, F0, top);
    add("claddingPale", a - 0.05, c + 0.05, -0.25, out + 0.12, F0, F0 + 0.45);
    const u = a + 0.3, v = c - 0.3, y0 = F0 + 0.8, y1 = F0 + 4.0;
    add("claddingPale", u, v, out, out + 0.08, y0, y0 + 0.12);
    add("claddingPale", u, v, out, out + 0.08, y1 - 0.12, y1);
    add("claddingPale", u, u + 0.12, out, out + 0.08, y0 + 0.12, y1 - 0.12);
    add("claddingPale", v - 0.12, v, out, out + 0.08, y0 + 0.12, y1 - 0.12);
  }
  // the lintel, the name board on it, the cornice over it and the eaves' underside
  add("claddingPale", s0 + 2.0, s1 - 2.0, -0.3, out - 0.05, F0 + 4.0, top);
  add("paint", ENTRY.s - 2.8, ENTRY.s + 2.8, out - 0.05, out + 0.03, F0 + 4.55, F0 + 5.5);
  add("claddingPale", s0 - 0.3, s1 + 0.3, -0.3, out + 0.3, top, top + 0.3);
  const eave = top + 0.38;
  const side = 1.5, front = out + 1.2;
  add("grey", s0 - side, s1 + side, -0.3, front, top + 0.3, eave);
  // the tiled roof: hipped, its ridge along the front, raised, its ends turned up
  const P = (s, d) => at(A5, w, s, d);
  const rise = 1.7, hip = 0.55, c = [P(s0 - side, front), P(s1 + side, front), P(s1 + side, -0.3), P(s0 - side, -0.3)];
  pitchedRoof(x, "roofDark", c, eave, rise, { hip });
  const back = (hip * (front + 0.3)) / 2, mid = (front - 0.3) / 2;
  const r0 = s0 - side + back, r1 = s1 + side - back;
  add("roofDark", r0 - 0.2, r1 + 0.2, mid - 0.16, mid + 0.16, eave + rise - 0.1, eave + rise + 0.3);
  for (const e of [r0 - 0.2, r1 - 0.25]) add("roofDark", e, e + 0.45, mid - 0.13, mid + 0.13, eave + rise + 0.25, eave + rise + 0.85);
  // behind the portal: the glass wall in its dark red grid, the stone door frame
  const a = s0 + 2.2, c2 = s1 - 2.2, d = -0.6, head = F0 + 4.0;
  add("glassPale", a, c2, d - 0.02, d + 0.02, F0, head);
  const k = 6;
  for (let i = 0; i <= k; i++) {
    const s = a + (i * (c2 - a)) / k;
    add("paintRed", Math.max(a, s - 0.06), Math.min(c2, s + 0.06), d + 0.025, d + 0.1, F0, head);
  }
  for (const y of [F0 + 2.75, F0 + 3.5]) add("paintRed", a + 0.01, c2 - 0.01, d + 0.025, d + 0.1, y - 0.05, y + 0.05);
  const m = ENTRY.s;
  add("claddingPale", m - 1.3, m - 1.0, d + 0.12, d + 0.3, F0, F0 + 3.2);
  add("claddingPale", m + 1.0, m + 1.3, d + 0.12, d + 0.3, F0, F0 + 3.2);
  add("claddingPale", m - 1.3, m + 1.3, d + 0.12, d + 0.3, F0 + 2.95, F0 + 3.25);
  x.flush(b);
}
