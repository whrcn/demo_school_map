// The east front (panoramas 48 and 9): the glass block (A12 to A13) and the porch in the notch behind the front's
// line (A13, A14, A15, A16), where four white columns carry the roof slab over a glass canopy and a stair climbs
// to the sixth canteen's door.
//   The glass block: the fourth canteen at the plaza, behind a white-tiled wall, a glazed front and a flat
//   canopy over its door; over them a grey band and a curtain wall of two storeys under the slab.
//   The porch: grey on its south side, glass on its back and its north-east side, from the terrace to the canopy.
import * as THREE from "three";
import { Boxes, inset, orient } from "../../kit/plan.js";
import { A12, at, CANOPY, CURTAIN, FLOORS, FRONT, OUTER, S, SOFFIT, TERRACE, WALLS } from "./common.js";
import { curtain, greyFace, windowsOf } from "./faces.js";

/** Along the glass block's front from A12 (panorama 9, its bearings scaled to the outline's 27.3 m; panorama 48):
 * the white-tiled wall, the fourth canteen's glazed front and door under a canopy, the fifth canteen's door at
 * the terrace's level, and the curtain wall from the south block to the grey pier by the porch. */
export const GLASS = { tiles: [0.4, 9.0], lower: [9.0, 19.0], canopy: [8.6, 19.4], fifth: [21.3, 25.8], curtain: [0.4, 25.5] };
/** The fourth canteen's glazed front stands back 1.2 m, the fifth's door 2.0 m; the canopy is 0.4 m thick and
 * reaches 2 m out. */
const LOWER = { back: -1.2, head: 4.6 }, FIFTH = { back: -2.0, head: 6.6 };

export function front(b) {
  const boxes = new Boxes();
  // ---- the glass block's front (wall A12-A13)
  const w = WALLS[12];
  greyFace(boxes, w, {
    open: [
      { s0: GLASS.tiles[0], s1: GLASS.lower[1], y0: 0, y1: LOWER.head },
      { s0: GLASS.fifth[0], s1: GLASS.fifth[1], y0: TERRACE - 0.1, y1: FIFTH.head },
      { s0: GLASS.curtain[0], s1: GLASS.curtain[1], y0: CURTAIN[0], y1: CURTAIN[1] },
    ],
  });
  // the white-tiled wall south of the door, standing 0.2 m proud
  boxes.add("claddingPale", w.p, w, GLASS.tiles[0], GLASS.tiles[1], -0.6, 0.2, -0.3, LOWER.head + 0.05);
  // the fourth canteen's glazed front, its returns, and the canopy over it
  curtain(boxes, w, 12, GLASS.lower[0], GLASS.lower[1], 0, LOWER.head - 0.05, { d: LOWER.back, row: 1.5, col: 2.0, pale: 0.2 });
  boxes.add("grey", w.p, w, GLASS.lower[1], GLASS.lower[1] + 0.3, LOWER.back - 0.2, -0.2, -0.25, LOWER.head + 0.1);
  boxes.add("grey", w.p, w, GLASS.canopy[0], GLASS.canopy[1], LOWER.back - 0.15, 2.0, LOWER.head - 0.05, LOWER.head + 0.35);
  // the fifth canteen's door at the terrace: glass doors set back, a grey lining round them, its floor
  curtain(boxes, w, 13, GLASS.fifth[0], GLASS.fifth[1], TERRACE, FIFTH.head - 0.05, { d: FIFTH.back, row: 2.1, col: 1.5, pale: 0.15 });
  boxes.add("grey", w.p, w, GLASS.fifth[0] - 0.3, GLASS.fifth[0], FIFTH.back - 0.2, -0.2, TERRACE - 0.1, FIFTH.head + 0.05);
  boxes.add("grey", w.p, w, GLASS.fifth[1], GLASS.fifth[1] + 0.3, FIFTH.back - 0.2, -0.2, TERRACE - 0.1, FIFTH.head + 0.05);
  boxes.add("grey", w.p, w, GLASS.fifth[0] - 0.15, GLASS.fifth[1] + 0.15, FIFTH.back - 0.2, -0.2, FIFTH.head - 0.12, FIFTH.head + 0.15);
  boxes.add("renderGrey", w.p, w, GLASS.fifth[0] - 0.2, GLASS.fifth[1] + 0.2, FIFTH.back - 0.25, -0.1, TERRACE - 0.3, TERRACE);
  // the curtain wall: two storeys, the floor between them a grey spandrel
  curtain(boxes, w, 14, GLASS.curtain[0], GLASS.curtain[1], CURTAIN[0], CURTAIN[1], { d: -0.5, floors: [FLOORS[2]] });

  // ---- the porch: its south side grey (wall A13-A14), its back and north-east side glass (A14-A15, A15-A16)
  const side = WALLS[13];
  greyFace(boxes, side, { wins: windowsOf(side, 13, 1.5, side.l - 1.5, FLOORS.slice(1)) });
  for (const k of [14, 15]) {
    const g = WALLS[k];
    greyFace(boxes, g, { open: [{ s0: 0.3, s1: g.l - 0.3, y0: TERRACE - 0.1, y1: CANOPY }] });
    curtain(boxes, g, k, 0.3, g.l - 0.3, TERRACE - 0.1, CANOPY, { d: -0.3, floors: [FLOORS[2]], col: 1.7 });
  }
  // the stair in the porch up to the sixth canteen's door at the back, and its landing
  const rise = FLOORS[2] - TERRACE, n = 37, run = 0.3, foot = -3.5, [s0, s1] = [28.2, 33.8];
  for (let k = 0; k < n; k++) boxes.add("renderGrey", A12, FRONT, s0, s1, foot - k * run - run, foot - k * run, TERRACE - 0.1, TERRACE + ((k + 1) * rise) / n);
  boxes.add("renderGrey", A12, FRONT, s0, s1, -S.notch - 0.05, foot - n * run, TERRACE - 0.1, FLOORS[2]);
  // the glass canopy over the porch, its edges just inside the walls round it
  const notch = orient([OUTER[13], OUTER[14], OUTER[15], OUTER[16]]);
  const shape = new THREE.Shape(inset(notch, -0.1).map(([x, z]) => new THREE.Vector2(x, -z)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  g.translate(0, CANOPY - 0.08, 0);
  b.add(g, "glassPale");
  boxes.flush(b);

  // the four white columns at the porch's mouth, from the terrace to the slab (panorama 48: evenly along it)
  for (let i = 0; i < 4; i++) {
    const s = S.porch[0] + ((i + 0.5) * (S.porch[1] - S.porch[0])) / 4, [x, z] = at(s, 2.3);
    const c = new THREE.CylinderGeometry(0.42, 0.42, SOFFIT - TERRACE + 0.4, 20, 1, true);
    c.translate(x, (SOFFIT + TERRACE) / 2, z);
    b.add(c, "paint");
  }
}
