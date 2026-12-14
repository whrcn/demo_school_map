// The walls (066, 063; web: grey brick): grey brick round the cross from a pale stone plinth to the eave, the
// openings left in it, the glass standing behind; a thick pale band between the floors; red columns on the
// upper floor; a painted beam at the top with a row of brackets over it under the eave. The middle block goes
// on up through its lower eave to a third floor with the same columns, beam and brackets.
import { Boxes, inset, prism } from "../../kit/plan.js";
import {
  BAND, BEAM, BEAM3, COL, COL_OUT, CORNICE, CROSS, CROSS_WALLS, FLOOR, FOOT, MID_RECT, MID_WALLS, PLINTH, REVEAL,
  ROW1, ROW2, ROW3, SKIN, SKIRT_TOP, SURROUND, WALL3_TOP, WALL_TOP,
} from "./common.js";
import { LOWER, UPPER } from "./layout.js";

const BRICK = "brickGrey", STONE = "claddingPale", BASE = "claddingPale", RED = "paintRed", PAINT = "paintTeal";

/** Brick from y0 to y1 along the whole wall (0..l), with the openings [{ s0, s1, y0, y1 }] left out. */
function pierced(add, l, y0, y1, holes) {
  const cuts = [...new Set([0, l, ...holes.flatMap((h) => [h.s0, h.s1])])].filter((s) => s >= 0 && s <= l).sort((a, b) => a - b);
  for (let k = 0; k + 1 < cuts.length; k++) {
    const a = cuts[k], b = cuts[k + 1];
    if (b - a < 1e-4) continue;
    const over = holes.filter((h) => h.s0 <= a + 1e-6 && h.s1 >= b - 1e-6).sort((p, q) => p.y0 - q.y0);
    let y = y0;
    for (const h of over) { if (h.y0 > y) add(BRICK, a, b, -SKIN, 0, y, h.y0); y = Math.max(y, h.y1); }
    if (y1 > y) add(BRICK, a, b, -SKIN, 0, y, y1);
  }
}

/** The beam, and the brackets on it under the eave, along a wall from s0 to s1. */
function beam(add, s0, s1, [b0, b1], top) {
  add(PAINT, s0 - 0.12, s1 + 0.12, -0.08, 0.12, b0, b1);
  const n = Math.max(1, Math.round((s1 - s0 - 0.6) / 0.5));
  for (let k = 0; k <= n; k++) {
    const s = s0 + 0.3 + (k * (s1 - s0 - 0.6)) / n;
    add(PAINT, s - 0.08, s + 0.08, -0.06, 0.34, b1, top + 0.02);
  }
}

export function walls(b) {
  // the glass: one block inside the brick, seen through every opening
  prism(b, inset(CROSS, REVEAL), FOOT + 0.1, WALL_TOP - 0.1, "glass");
  prism(b, inset(MID_RECT, REVEAL), WALL_TOP - 0.35, WALL3_TOP - 0.1, "glass");
  const bx = new Boxes();

  CROSS_WALLS.forEach((w, i) => {
    const add = (m, s0, s1, d0, d1, y0, y1) => { if (s1 > s0 && y1 > y0) bx.add(m, w.p, w, s0, s1, d0, d1, y0, y1); };
    const L = LOWER[i], l = w.l;
    const holes = [
      ...L.low.map(([s0, s1]) => ({ s0, s1, y0: ROW1[0], y1: ROW1[1] })),
      ...L.up.map(([s0, s1]) => ({ s0, s1, y0: ROW2[0], y1: ROW2[1] })),
    ];
    // the door's opening, from the floor to the head (197); the surround in front of it is entrance.js's
    // (a little wider than the surround's own opening, so that the brick's cut stands behind its piers)
    const door = L.door === null ? null : [L.door - SURROUND.door - 0.02, L.door + SURROUND.door + 0.02];
    if (door) holes.push({ s0: door[0], s1: door[1], y0: FLOOR - 0.06, y1: SURROUND.top + 0.04 });
    pierced(add, l, PLINTH - 0.05, WALL_TOP, holes);
    // the plinth of pale stone, a little proud of the brick (066, 197), left open where the door is
    // (the stone ends at the surround's opening, before the brick's cut, so that the two do not share a face)
    const cut = door ? [L.door - SURROUND.door, L.door + SURROUND.door] : null;
    for (const [s0, s1] of cut ? [[-0.08, cut[0]], [cut[1], l + 0.08]] : [[-0.08, l + 0.08]]) {
      add(BASE, s0, s1, -SKIN + 0.04, 0.08, FOOT - 0.05, PLINTH);
    }
    // the band between the floors: a flat face, and a cornice standing further out over it (066)
    add(STONE, -0.05, l + 0.05, -0.03, 0.05, BAND[0], BAND[1]);
    add(STONE, -0.25, l + 0.25, -0.03, 0.25, CORNICE[0], CORNICE[1]);
    // the red columns of the upper floor, from the cornice to the beam
    for (const c of L.cols) add(RED, c - COL / 2, c + COL / 2, -0.05, COL_OUT, CORNICE[1] - 0.05, BEAM[0] + 0.05);
    beam(add, 0, l, BEAM, WALL_TOP);
  });

  // the middle block above the wings' eaves: the top floor, from under its lower eave to its own eave
  MID_WALLS.forEach((w, i) => {
    const add = (m, s0, s1, d0, d1, y0, y1) => { if (s1 > s0 && y1 > y0) bx.add(m, w.p, w, s0, s1, d0, d1, y0, y1); };
    const U = UPPER[i], l = w.l;
    pierced(add, l, WALL_TOP - 0.3, WALL3_TOP, U.up.map(([s0, s1]) => ({ s0, s1, y0: ROW3[0], y1: ROW3[1] })));
    for (const c of U.cols) add(RED, c - COL / 2, c + COL / 2, -0.05, COL_OUT, SKIRT_TOP - 0.4, BEAM3[0] + 0.05);
    beam(add, 0, l, BEAM3, WALL3_TOP);
  });
  bx.flush(b);
}
