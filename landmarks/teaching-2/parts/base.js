// The two pale stone storeys under the brick box: the ground storey and the deck's storey, with narrow upright
// windows (faces.js). On the south the west corner stands open on piers two storeys tall, with the stair up to
// the deck under the tall recess, and the ground storey east of it is open behind piers. Three ways go through
// at the deck: the bridge's on the south, the slot on the east, and one on the north.
import { Boxes } from "../../kit/plan.js";
import { BOX, DECK, DEPTH, EAST, FOOT, GALLERY, NORTH, SOUTH, WALL } from "./common.js";
import { stoneFace, way } from "./faces.js";

/** The windows' foot and head in each storey: tall in the deck's storey, with a pale lower light (panorama 4). */
export const WIN_D = [DECK + 0.35, BOX - 0.9], WIN_G = [0.9, 3.3];
/** Where the west wing ends over the open corner, along the west wall. */
const WEST_END = WALL.west.l - DEPTH.south;
/** The stone's top, just inside the brick's foot; the floor line between the two storeys; the ways' ceiling. */
const TOP_S = BOX + 0.1, MID = DECK - 0.5, WAY_TOP = BOX - 0.5;

/** The stone faces of the two storeys, and the walls of the ways through. */
export function base(b) {
  const boxes = new Boxes(), D = { win: WIN_D, frost: 1.0 }, G = { win: WIN_G }, E = WALL.east;
  stoneFace(boxes, WALL.west, FOOT, MID, { ...G, to: WEST_END });
  stoneFace(boxes, WALL.west, MID, TOP_S, { ...D, to: WEST_END });
  stoneFace(boxes, WALL.south, FOOT, MID, { ...G, from: SOUTH.pilotis });
  stoneFace(boxes, WALL.south, MID, TOP_S, { ...D, from: SOUTH.recess[1] - 0.02, open: [SOUTH.bridge] });
  stoneFace(boxes, WALL.south, FOOT, TOP_S, { from: SOUTH.wall[0], to: SOUTH.wall[1] });
  stoneFace(boxes, E, FOOT, MID, G);
  stoneFace(boxes, E, MID, TOP_S, { ...D, open: [[EAST.slot[0] + 0.02, EAST.slot[1] - 0.02]] });
  stoneFace(boxes, WALL.north, FOOT, MID, G);
  stoneFace(boxes, WALL.north, MID, TOP_S, { ...D, open: [NORTH.pass] });
  // the north wing's face on the court; its way through comes out by the court's north-east corner
  const L = WALL.courtN.l;
  stoneFace(boxes, WALL.courtN, FOOT, MID, { ...G, inner: true });
  stoneFace(boxes, WALL.courtN, MID, TOP_S, { ...D, inner: true, open: [[L - 6.7, L - 0.7]] });
  way(boxes, WALL.south, DEPTH.south - GALLERY, SOUTH.bridge, MID, WAY_TOP, "stoneWarm");
  way(boxes, WALL.north, DEPTH.north - 0.36, NORTH.pass, MID, WAY_TOP, "stoneWarm");
  // the slot is taller: its sides only (box.js has its upper storey and its ceiling)
  boxes.add("stoneWarm", E.p, E, EAST.slot[0] - 0.3, EAST.slot[0] + 0.02, -(DEPTH.east - GALLERY), -0.36, MID - 0.03, TOP_S);
  boxes.add("stoneWarm", E.p, E, EAST.slot[1] - 0.02, EAST.slot[1] + 0.3, -(DEPTH.east - GALLERY), -0.36, MID - 0.03, TOP_S);
  boxes.flush(b);
}

/** The open corner, the stair, the piers of the open ground storey, and the floors of the ways through. */
export function undercroft(b) {
  const boxes = new Boxes(), S = WALL.south, W = WALL.west, E = WALL.east, N = WALL.north, [r0, r1] = SOUTH.recess;
  const s = (...a) => boxes.add("stoneWarm", S.p, S, ...a), w = (...a) => boxes.add("stoneWarm", W.p, W, ...a);
  // the corner: piers two storeys tall, the walls that close it on the east and the north, its ceiling
  for (const at of [0.95, 5.0]) s(at - 0.4, at + 0.4, -1.2, -0.4, FOOT, TOP_S);
  for (const at of [5.0, 10.0]) w(W.l - at - 0.4, W.l - at + 0.4, -1.2, -0.4, FOOT, TOP_S);
  s(r1 - 0.02, r1 + 0.4, -DEPTH.south + 0.4, -0.36, FOOT, TOP_S);
  w(WEST_END - 0.4, WEST_END, -DEPTH.west + 0.4, -0.36, FOOT, TOP_S);
  s(0.5, r0 - 0.3, -DEPTH.south + 0.5, -0.52, BOX - 0.1, BOX + 0.15);
  s(r0 - 0.3, r1 + 0.3, -DEPTH.south + 0.5, -SOUTH.recessDepth - 0.3, BOX - 0.1, BOX + 0.15);
  // the stair from the ground to the deck under the tall recess, and its landing toward the court
  const rise = 0.15, tread = 0.3, n = Math.round(DECK / rise), out = 3.0;
  for (let i = 1; i <= n; i++) s(r0 + 0.5, r1 - 0.5, out - i * tread, out - (i - 1) * tread, FOOT, i * rise);
  s(r0 - 0.4, r1, -DEPTH.south + GALLERY, out - n * tread + 0.02, DECK - 0.4, DECK - 0.01);
  // the open ground storey east of the stair: piers, the floor over it, the glass wall at its back, its east end
  const bay = (SOUTH.pilotis - r1 - 0.6) / 4;
  for (let k = 1; k < 4; k++) s(r1 + 0.3 + k * bay - 0.35, r1 + 0.3 + k * bay + 0.35, -1.05, -0.36, FOOT, DECK - 0.4);
  s(r1 + 0.4, SOUTH.pilotis, -6.45, -0.36, DECK - 0.45, DECK - 0.05);
  s(SOUTH.pilotis, SOUTH.pilotis + 0.4, -6.4, -0.36, FOOT, DECK - 0.4);
  boxes.add("screenGrey", S.p, S, r1 + 0.38, SOUTH.pilotis + 0.02, -6.5, -6.3, FOOT + 0.03, DECK - 0.45);
  const panes = Math.round((SOUTH.pilotis - r1 - 0.4) / 1.5), pw = (SOUTH.pilotis - r1 - 0.4) / panes;
  for (let i = 0; i < panes; i++) boxes.add("glass", S.p, S, r1 + 0.4 + i * pw + 0.04, r1 + 0.4 + (i + 1) * pw - 0.04, -6.32, -6.26, 0.1, DECK - 0.55);
  // the floors of the three ways through, at the deck
  const floor = (v, [s0, s1], far) => boxes.add("renderBeige", v.p, v, s0, s1, far, -0.4, DECK - 0.55, DECK - 0.03);
  floor(S, SOUTH.bridge, -DEPTH.south + GALLERY);
  floor(E, EAST.slot, -DEPTH.east + GALLERY + 0.05);
  floor(N, NORTH.pass, -DEPTH.north);
  // the dark cores of the two storeys, behind the faces and beside the ways through
  const back = GALLERY + 1.2, m = 0.35;
  const core = (name, s0, s1, d0, y0, y1, bk = back) => boxes.add("void", WALL[name].p, WALL[name], s0, s1, -(DEPTH[name] - bk), d0, y0, y1);
  const g = [FOOT + 0.05, DECK - 0.6], d = [DECK - 0.3, BOX - 0.15];
  core("south", SOUTH.pilotis + 0.45, S.l - 1.2, -1.45, ...g);
  core("south", r1 + 0.45, SOUTH.pilotis + 0.45, -6.55, ...g);
  core("south", r1 + 0.45, SOUTH.bridge[0] - m, -1.45, ...d);
  core("south", SOUTH.bridge[1] + m, S.l - 1.2, -1.45, ...d);
  for (const y of [g, d]) core("west", 1.2, WEST_END - 0.45, -1.45, ...y);
  core("east", 1.2, E.l - 1.2, -1.45, ...g);
  core("east", 1.2, EAST.slot[0] - m, -1.45, ...d);
  core("east", EAST.slot[1] + m, E.l - 1.2, -1.45, ...d);
  core("north", 1.2, N.l - 1.2, -1.45, ...g, 1.5);
  core("north", 1.2, NORTH.pass[0] - m, -1.45, ...d, 1.5);
  core("north", NORTH.pass[1] + m, N.l - 1.2, -1.45, ...d, 1.5);
  boxes.flush(b);
}
