// The small square tower (22, 27, 1): its walls (walls.js) end in a cornice on small blocks under a pyramid
// roof of blue tiles, with a blue glazed finial on its top, a knob on a stem (22).
import * as THREE from "three";
import { Boxes, pitchedRoof } from "../../kit/plan.js";
import { TOWER, TOWER_RISE, TOWER_TOP, faceOf, RENDER as WALL, TILES as TILE } from "./common.js";
import { cornice } from "./roofs.js";


export function tower(b) {
  const bx = new Boxes();
  const { u0, u1, w0, w1 } = TOWER;
  const corners = [[u0, w0], [u0, w1], [u1, w1], [u1, w0]];
  for (let k = 0; k < 4; k++) { const f = faceOf(corners[k], corners[(k + 1) % 4]); cornice(bx, WALL, f, 0, f.l, TOWER_TOP - 0.14); }
  // the eaves' band of tiles, and the pyramid on it
  bx.box(TILE, u0 - 0.38, u1 + 0.38, TOWER_TOP - 0.12, TOWER_TOP, w0 - 0.38, w1 + 0.38);
  pitchedRoof(bx, TILE, corners, TOWER_TOP, TOWER_RISE + 0.35 * TOWER_RISE / ((u1 - u0) / 2), { over: 0.38 });
  bx.flush(b);
  // the finial
  const top = TOWER_TOP + TOWER_RISE + 0.35 * TOWER_RISE / ((u1 - u0) / 2) - 0.08;
  const prof = [[0, 0], [0.1, 0], [0.1, 0.12], [0.07, 0.2], [0.17, 0.32], [0.21, 0.45], [0.17, 0.6], [0.08, 0.7], [0.05, 0.78], [0, 0.82]];
  const g = new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 14);
  g.translate((u0 + u1) / 2, top, (w0 + w1) / 2);
  b.add(g, TILE);
}
