// The two pale storeys under the brick box, on A's four outer faces: narrow upright windows at an even pitch, the
// upper row with a pale lower light (panoramas 2, 4, 11). Three corners stand open on piers two storeys tall; the
// portal goes through the south wing with the stair up to the court's deck (panorama 11); porches two storeys
// tall in the west and east faces (panoramas 2, 24); the bridge from Teaching Building 2 comes in at the deck
// through the north face (panorama 4).
import { Boxes } from "../../kit/plan.js";
import { BASE_IN, BASE_TOP, DECK, DEPTH, FACES, FLOORS, FOOT, GAL, L, OPEN, PORCH, PORTAL, REC, REC_H, STAIR, ub, W } from "./common.js";
import { paleFace, way } from "./faces.js";

/** The windows' foot and head in each storey; the lower storey's top, a little under the deck's floor. */
export const WIN_G = [0.9, 3.5], WIN_D = [DECK + 0.45, BASE_TOP - 0.7], MID = DECK - 0.3, TOP_B = BASE_TOP + 0.1;
const G = { win: WIN_G }, U = { win: WIN_D, frost: 1.0 };
/** Where the bridge from Teaching Building 2 meets the north face, along it from its east corner (panorama 4,
 * x = -19 on the plan), and where the pale block B stands against it (its outline). */
export const BRIDGE = [54.0, 59.5], B_ON_A = [3.2, 26.2];

/** A face's two storeys, from s0 to s1, with `open` left out of both and `openUp` out of the upper only. */
function storeys(boxes, w, s0, s1, open = [], openUp = []) {
  paleFace(boxes, w, FOOT, MID, { ...G, from: s0, to: s1, open });
  paleFace(boxes, w, MID, TOP_B, { ...U, from: s0, to: s1, open: [...open, ...openUp] });
}

export function base(b) {
  const boxes = new Boxes(), { south: S, east: E, north: N, west: Wf } = FACES, i = BASE_IN;
  const [sw, se, nw] = [OPEN.sw, OPEN.se, OPEN.nw];
  // the south face: the open corner, the plain wall to the portal, the portal, the windows, the open corner
  paleFace(boxes, S, FOOT, TOP_B, { from: sw[1], to: PORTAL.u0 - 0.02 });
  storeys(boxes, S, PORTAL.u1 + 0.02, se[0]);
  // the east face (s = v): the open corner, the porch
  storeys(boxes, E, se[3], E.l - i, [PORCH.east]);
  // the north face (s = L - u): block B stands against it; the bridge's way in at the deck; the open corner
  storeys(boxes, N, i, L - nw[1], [B_ON_A], [BRIDGE]);
  paleFace(boxes, N, FOOT, TOP_B, { from: B_ON_A[0], to: B_ON_A[1] });
  // the west face (s = W - v): the open corners at both ends, the porch
  storeys(boxes, Wf, W - nw[2], W - sw[3], [[W - PORCH.west[1], W - PORCH.west[0]]]);
  // the inner walls of the open corners: the back wall and the side wall of each
  // (plain: panorama 11 shows the south-west corner's back wall bare)
  const back = (u0, u1, v, w = FACES.south) => paleFace(boxes, w, FOOT, TOP_B, { from: u0, to: u1, at: -v });
  back(i, sw[1], sw[3]);
  back(se[0], L - i, se[3]);
  paleFace(boxes, FACES.north, FOOT, TOP_B, { from: L - nw[1], to: L - i, at: -(W - nw[2]) });
  paleFace(boxes, FACES.west, FOOT, TOP_B, { from: W - sw[3], to: W - i, at: -sw[1] });
  paleFace(boxes, FACES.east, FOOT, TOP_B, { from: i, to: se[3], at: -(L - se[0]) });
  paleFace(boxes, FACES.west, FOOT, TOP_B, { from: i, to: W - nw[2], at: -nw[1] });
  // the bridge's way in, through the north wing to its gallery on the court
  way(boxes, N, DEPTH.north - GAL, BRIDGE, MID, BASE_TOP - 0.6, "stoneWarm");
  boxes.add("renderBeige", N.p, N, BRIDGE[0], BRIDGE[1], -(DEPTH.north - GAL), -i, MID + 0.02, DECK - 0.02);
  // the porches: their back walls of glass and their side walls
  porch(boxes, E, PORCH.east);
  porch(boxes, Wf, [W - PORCH.west[1], W - PORCH.west[0]]);
  boxes.flush(b);
}

/** A porch two storeys tall in wall w from s0 to s1: its sides, its ceiling, a glass wall at its back. */
function porch(boxes, w, [s0, s1]) {
  const d = 0.5 + 3.0;
  way(boxes, w, d + 0.3, [s0, s1], FOOT, BASE_TOP - 0.25, "stoneWarm");
  boxes.add("screenGrey", w.p, w, s0 + 0.02, s1 - 0.02, -d - 0.25, -d, FOOT, BASE_TOP - 0.2);
  const n = Math.round((s1 - s0) / 1.6), pw = (s1 - s0) / n;
  for (let k = 0; k < n; k++) for (const [y0, y1] of [[0.1, 3.2], [3.4, MID - 0.1], [MID + 0.2, BASE_TOP - 0.45]])
    boxes.add("glass", w.p, w, s0 + k * pw + 0.06, s0 + (k + 1) * pw - 0.06, -d + 0.02, -d + 0.08, y0, y1);
  // the floor between its two storeys, seen through the glass as a band
  boxes.add("stoneWarm", w.p, w, s0 + 0.02, s1 - 0.02, -d + 0.08, -d + 0.4, MID - 0.05, MID + 0.15);
}

/** The open corners' piers and ceilings, and the portal: its walls, its stair, the galleries across its end. */
export function undercroft(b) {
  const boxes = new Boxes(), u = (...a) => ub(boxes, ...a);
  // the corner piers, under the brick box's corners, and the ceilings over the open corners
  const pier = (u0, v0) => u("stoneWarm", u0, u0 + 1.2, v0, v0 + 1.2, FOOT, BASE_TOP + 0.05);
  pier(0.7, 0.7); pier(L - 1.9, 0.7); pier(0.7, W - 1.9);
  for (const [u0, u1, v0, v1] of [OPEN.sw, OPEN.se, OPEN.nw]) u("stoneWarm", u0 + 0.63, u1 - 0.63, v0 + 0.63, v1 - 0.63, BASE_TOP - 0.15, BASE_TOP + 0.05);
  // the portal: its two side walls, pale below the brick box and brick above, and its ceiling
  const { u0, u1, top } = PORTAL, v1 = DEPTH.south, i0 = 0.45;
  for (const [a, c] of [[u0 - 0.4, u0], [u1, u1 + 0.4]]) {
    u("stoneWarm", a, c, i0, v1 - 0.02, FOOT, BASE_TOP);
    u("brickTaupe", a, c, i0, v1 - 0.02, BASE_TOP, top + 0.3);
  }
  u("screenGrey", u0 - 0.02, u1 + 0.02, 0.64, v1 - 0.64, top, top + 0.25);
  // the stair from the ground up to the deck, and the landing that carries on to the court
  const rise = DECK / STAIR.steps;
  for (let k = 0; k < STAIR.steps; k++) u("stoneWarm", u0 + 0.32, u1 - 0.32, STAIR.v0 + k * STAIR.going, STAIR.v0 + STAIR.steps * STAIR.going + 0.01, FOOT, (k + 1) * rise);
  u("renderBeige", u0 + 0.01, u1 - 0.01, STAIR.v0 + STAIR.steps * STAIR.going, v1 + 0.02, FOOT + 0.05, DECK - 0.01);
  // the low walls each side of the flight, and the galleries across the portal's end at two floors
  for (const a of [u0 + 0.01, u1 - 0.31]) u("paint", a, a + 0.3, STAIR.v0 - 0.3, STAIR.v0 + STAIR.steps * STAIR.going, FOOT, DECK + 1.0);
  for (const f of FLOORS.slice(0, 2)) {
    u("paint", u0 - 0.03, u1 + 0.03, v1 - GAL, v1 - 0.05, f - 0.55, f + 1.1);
    u("screenGrey", u0 - 0.02, u1 + 0.02, v1 - GAL - 0.4, v1 - GAL + 0.02, f + 1.1, REC[FLOORS.indexOf(f)] + REC_H);
  }
  boxes.flush(b);
}
