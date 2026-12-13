// The walls: fair-faced grey brick (52; museum), a skin round a dark core, from FOOT to WALL_TOP, where three
// corbelled courses carry the eaves (museum). The openings are cut through the skin a little larger than the stone
// round them, so that no face of the brick lies on the stone's. A low brick plinth stands a few centimetres out to
// the floor's level (52: a joint along the wall at the floor's level beside the steps).
import * as THREE from "three";
import { Boxes, prism } from "../../kit/plan.js";
import { FOOT, FLOOR, DOOR, OCULUS, WALL_TOP, CORBEL, SIDE_WIN, SKIN } from "./common.js";
import { HD, HW, WALLS, panel, archPts, circlePts, at2 } from "./shapes.js";

const BRICK = "brickGrey";

/** A wall's outline (u along it, y up) between a and b along it, with holes. */
function wallShape(a, b) {
  return new THREE.Shape([new THREE.Vector2(a, FOOT), new THREE.Vector2(b, FOOT), new THREE.Vector2(b, WALL_TOP), new THREE.Vector2(a, WALL_TOP)]);
}
const doorHole = (x) => new THREE.Path(archPts(x, DOOR.w + 0.04, FLOOR - 0.03, DOOR.crown + 0.02));
const windowHole = (x) => new THREE.Path(archPts(x, SIDE_WIN.w + 0.04, SIDE_WIN.y0 - 0.04, SIDE_WIN.crown + 0.02));

export function body(b) {
  // the east front (52): the door between two round windows; the west end (not seen): blank
  const east = wallShape(0, 2 * HW);
  east.holes.push(doorHole(HW), ...[-1, 1].map((sg) => new THREE.Path(circlePts(HW + sg * OCULUS.c, OCULUS.y, OCULUS.r - OCULUS.ring + 0.02))));
  panel(b, BRICK, WALLS.east, east, -SKIN, 0);
  panel(b, BRICK, WALLS.west, wallShape(0, 2 * HW), -SKIN, 0);
  // the south front: the main door in its middle, a window either side; the north: three windows (not seen)
  const south = wallShape(SKIN, 2 * HD - SKIN);
  south.holes.push(doorHole(HD), ...SIDE_WIN.south.map((s) => windowHole(HD + s)));
  panel(b, BRICK, WALLS.south, south, -SKIN, 0);
  const north = wallShape(SKIN, 2 * HD - SKIN);
  north.holes.push(...SIDE_WIN.north.map((s) => windowHole(HD - s)));
  panel(b, BRICK, WALLS.north, north, -SKIN, 0);

  const bx = new Boxes();
  for (const w of Object.values(WALLS)) {
    // the plinth, 4 cm out of the wall, up to just under the floor's level
    bx.add(BRICK, w.p, w, -0.04, w.l + 0.04, -0.1, 0.04, FOOT, FLOOR - 0.05);
    // the corbelled courses under the eaves, each a step further out
    for (let k = 1; k <= CORBEL.n; k++) {
      const o = k * CORBEL.step, top = WALL_TOP - (CORBEL.n - k) * CORBEL.h;
      bx.add(BRICK, w.p, w, -o, w.l + o, -0.1, o, top - CORBEL.h, top);
    }
  }
  bx.flush(b);

  // the dark core seen through the openings, its faces inside the brick skin
  const i = SKIN - 0.03;
  prism(b, [at2(-HD + i, -HW + i), at2(HD - i, -HW + i), at2(HD - i, HW - i), at2(-HD + i, HW - i)], FOOT + 0.05, WALL_TOP - 0.05, "void");
}
