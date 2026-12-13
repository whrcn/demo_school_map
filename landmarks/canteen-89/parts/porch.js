// The porch under the slab on the south-south-east front (panoramas 62 and 52): the slab with its pale soffit and
// a strip of skylight at the back, the red-tiled block at the west end (its front and its return into the porch),
// the three square white columns, the canteens' fronts (glazed, two storeys, over the plinth west of the stair;
// deep in the porch behind the stair, glazed below and tiled with a ribbon window above), and the grey block's
// inner face at the east end with its door and a window over it.
import { hash } from "../../kit/gothic.js";
import { Boxes } from "../../kit/plan.js";
import { A1, FLOORS, FOOT, FR, LEN, RED_FLOORS, ROOF, S, sideE, sideW, SOFFIT, TERRACE } from "./common.js";
import { curtain, skin } from "./faces.js";

/** The red block's windows (panorama 62: two to a storey on its front, of mixed sizes, some tall and narrow):
 * about every 5.5 m along a face, in each of its three storeys, their width and height by the hash. */
export function redWindows(seed, from, to) {
  const n = Math.max(1, Math.floor((to - from - 1) / 5.5)), step = (to - from) / n, out = [];
  for (let i = 0; i < n; i++) for (const f of RED_FLOORS) {
    const c = from + (i + 0.5) * step, w = 1.0 + 0.6 * hash(seed, i, f), h = 1.6 + 0.8 * hash(seed, i, f, 3);
    out.push({ a0: c - w / 2, a1: c + w / 2, y0: f + 0.9, y1: f + 0.9 + h });
  }
  return out;
}

export function porch(b) {
  const boxes = new Boxes();
  const [st0, st1] = S.stair;
  // the slab over the porch, from the soffit up into the roof, and its pale soffit (lit from the plaza)
  boxes.add("grey", A1, FR, 0, LEN, S.back - 0.2, 0, SOFFIT, ROOF - 0.1);
  boxes.add("claddingPale", A1, FR, 0.1, S.east + 0.2, S.back - 0.1, -0.05, SOFFIT - 0.03, SOFFIT + 0.1);
  // the skylight at the back of the soffit (panorama 62: a strip of pale panes running along the back)
  boxes.add("glassPale", A1, FR, st0 - 10, S.east - 1.5, -16.8, -15.4, SOFFIT - 0.1, SOFFIT + 0.05);
  for (let s = st0 - 10; s <= S.east - 1.5 + 1e-6; s += 1.85) boxes.add("screenSilver", A1, FR, s - 0.05, s + 0.05, -16.9, -15.3, SOFFIT - 0.16, SOFFIT - 0.09);
  // the red block: its front 3 m behind the slab's edge, and its return into the porch (one small window seen)
  skin(boxes, "brickBrown", FR, 0, S.red, FOOT, SOFFIT, { d0: S.redFront - 0.45, d1: S.redFront, wins: redWindows(1, 0, S.red) });
  skin(boxes, "brickBrown", sideE(S.red), -S.redFront, -S.back, FOOT, SOFFIT, { wins: [{ a0: 4.4, a1: 5.4, y0: 5.0, y1: 6.3 }] });
  // the columns, white tiles, from below the plaza into the slab
  for (const c of S.cols) boxes.add("claddingPale", A1, FR, c - S.col / 2, c + S.col / 2, S.colD[0], S.colD[1], FOOT, SOFFIT + 0.1);
  // west of the stair: the glazed front, two storeys, over the walk on the plinth
  curtain(boxes, FR, 7, S.red, st0, TERRACE, SOFFIT, { d: S.glass, floors: [FLOORS[1]] });
  // its returns at the stair, grey, from the walk's glass to the deep front
  skin(boxes, "grey", sideE(st0), -S.glass + 0.2, -S.back, TERRACE, SOFFIT, { d0: -0.3, d1: 0 });
  // behind the stair: glass doors and shop fronts below, grey tiles with a ribbon window above
  curtain(boxes, FR, 8, st0, S.east, TERRACE, FLOORS[1], { d: S.back, col: 2.0, row: 1.8, pale: 0.2 });
  const back = { p: A1, t: FR.t, n: FR.n };
  skin(boxes, "grey", back, st0, S.east, FLOORS[1], SOFFIT, { d0: S.back - 0.45, d1: S.back, wins: [{ a0: st0 + 1.0, a1: S.east - 1.0, y0: FLOORS[1] + 0.9, y1: FLOORS[1] + 2.3 }] });
  // the light glass canopy on steel ribs over the door at the top of the stair (panorama 52)
  const cv = [st0 + 5, st0 + 13], cy = TERRACE + 3.2;
  boxes.add("glassPale", A1, FR, cv[0], cv[1], S.back - 0.05, S.back + 1.6, cy, cy + 0.05);
  for (let s = cv[0]; s <= cv[1] + 1e-6; s += 2) boxes.add("screenSilver", A1, FR, s - 0.04, s + 0.04, S.back - 0.07, S.back + 1.65, cy + 0.06, cy + 0.16);
  // the rail along the walk's edge on the plinth: a top bar on posts
  for (let s = S.red + 0.5; s <= st0 - 0.4 + 1e-6; s += 1.5) boxes.add("screenSilver", A1, FR, s - 0.03, s + 0.03, S.plinth - 0.15, S.plinth - 0.09, TERRACE, TERRACE + 1.05);
  boxes.add("screenSilver", A1, FR, S.red, st0 - 0.3, S.plinth - 0.17, S.plinth - 0.07, TERRACE + 1.0, TERRACE + 1.08);
  // the grey block's inner face: a door at the terrace with a window over it (the canteen's name over the door
  // and the tall words beside it are not drawn)
  const door = { a0: -13.5, a1: -11.0, y0: TERRACE, y1: TERRACE + 3.0 };
  const wE = sideW(S.east);
  skin(boxes, "grey", wE, S.back, 0, FOOT, SOFFIT, { open: [door], wins: [{ a0: -14.0, a1: -10.5, y0: 7.4, y1: 10.0 }] });
  boxes.add("void", wE.p, wE, door.a0 - 0.05, door.a1 + 0.05, -0.42, -0.36, door.y0 + 0.01, door.y1 + 0.05);
  boxes.flush(b);
}
