// The dark brick box: the three upper storeys of the four wings. Its outer faces and the north wing's face on
// the court are brick with red-lined recesses (faces.js); the flat roof lies behind the parapets; the dark
// cores stand behind the faces; the two holes cut in the box are lined (the tall recess on the south in dark
// grey panels, the slot on the east in brick).
import { Boxes, inset, prism } from "../../kit/plan.js";
import { BOX, DEPTH, EAST, FLOOR, GALLERY, HOLE, RING, SOUTH, STOREY, TOP, WALL } from "./common.js";
import { brickFace, REC_H } from "./faces.js";

/** The top of the tall recess on the south: the head of the second row of recesses. The slot's: of the first. */
const RECESS_TOP = FLOOR + STOREY + REC_H, SLOT_TOP = FLOOR + REC_H;

/** The brick faces, and the linings of the tall recess and the slot. */
export function box(b) {
  const boxes = new Boxes(), S = WALL.south, E = WALL.east, [r0, r1] = SOUTH.recess, [e0, e1] = EAST.slot;
  brickFace(boxes, WALL.west, 11);
  brickFace(boxes, S, 12, { open: [{ s0: r0, s1: r1, y0: 0, y1: RECESS_TOP }] });
  brickFace(boxes, E, 13, { blank: [EAST.blank], open: [{ s0: e0, s1: e1, y0: 0, y1: SLOT_TOP }] });
  brickFace(boxes, WALL.north, 14);
  brickFace(boxes, WALL.courtN, 15);
  // the tall recess: two sides, the back, the ceiling
  const foot = BOX + 0.1, deep = SOUTH.recessDepth, lin = (...a) => boxes.add("screenGrey", S.p, S, ...a);
  lin(r0 - 0.3, r0, -deep, -0.51, foot, RECESS_TOP + 0.3);
  lin(r1, r1 + 0.3, -deep, -0.51, foot, RECESS_TOP + 0.3);
  lin(r0 - 0.3, r1 + 0.3, -deep - 0.3, -deep, foot, RECESS_TOP + 0.3);
  lin(r0, r1, -deep, -0.51, RECESS_TOP - 0.03, RECESS_TOP + 0.3);
  // the slot's upper storey: two sides and the ceiling
  const far = -(DEPTH.east - GALLERY), br = (...a) => boxes.add("brickTaupe", E.p, E, ...a);
  br(e0 - 0.3, e0, far, -0.51, BOX + 0.1, SLOT_TOP + 0.3);
  br(e1, e1 + 0.3, far, -0.51, BOX + 0.1, SLOT_TOP + 0.3);
  br(e0, e1, far, -0.51, SLOT_TOP - 0.03, SLOT_TOP + 0.3);
  boxes.flush(b);
}

/** The flat roof behind the parapets, and the dark cores of the three storeys. */
export function roof(b) {
  prism(b, inset(RING.outer, 0.3), TOP - 0.7, TOP - 0.5, "roofGrey", [inset(HOLE, -0.2)]);
  const boxes = new Boxes(), y0 = BOX + 0.3, y1 = TOP - 0.8, back = GALLERY + 1.2, m = 0.35;
  const core = (name, s0, s1, d0, ya, yb, bk = back) => boxes.add("void", WALL[name].p, WALL[name], s0, s1, -(DEPTH[name] - bk), d0, ya, yb);
  const S = WALL.south.l, E = WALL.east.l, [r0, r1] = SOUTH.recess, [e0, e1] = EAST.slot;
  core("south", 1.2, r0 - m, -1.15, y0, RECESS_TOP + 0.35);
  core("south", r0 - m, r1 + m, -SOUTH.recessDepth - m, y0, RECESS_TOP + 0.35);
  core("south", r1 + m, S - 1.2, -1.15, y0, RECESS_TOP + 0.35);
  core("south", 1.2, S - 1.2, -1.15, RECESS_TOP + 0.35, y1);
  core("west", 1.2, WALL.west.l - 1.2, -1.15, y0, y1);
  core("east", 1.2, e0 - m, -1.15, y0, SLOT_TOP + 0.35);
  core("east", e1 + m, E - 1.2, -1.15, y0, SLOT_TOP + 0.35);
  core("east", 1.2, E - 1.2, -1.15, SLOT_TOP + 0.35, y1);
  core("north", 1.2, WALL.north.l - 1.2, -1.15, y0, y1, 1.2);
  boxes.flush(b);
}
