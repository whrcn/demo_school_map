// The glass tower on the south front (panoramas 85, 68 and 59). Its front part, the prow B0-B1 and the A4-A5
// front, is cut by a plane that falls south-eastward, edged by a broad dark band; behind it the rear part rises
// the full ten storeys. Every face is a curtain wall of green-grey glass on a silver grid, two panes a storey.
// Under the A4-A5 front the lobby is set back behind a row of six dark grey piers (panorama 68).
import { Boxes } from "../../kit/plan.js";
import { hash } from "../../kit/gothic.js";
import { BAND, FOOT, FRONT, FRONT_MAX, LOBBY, REAR, REAR_TOP, STOREY, STOREYS, bandTop, wallsOfRing } from "./common.js";
import { across, curtain, end, flat, roof, strip, upright } from "./faces.js";

/** The front part's top: the band's plane, no higher than FRONT_MAX. */
export const FRONT_TOP = { at: bandTop, cuts: [(x, z) => 39.4 - 0.381 * x - 0.443 * z - FRONT_MAX] };
const FLOORS = Array.from({ length: STOREYS }, (_, k) => LOBBY + k * STOREY);
/** The lobby's glass and the piers before it, under the A4-A5 front. */
const LOBBY_BACK = 3.0, PIERS = 6;

export function tower(b) {
  const boxes = new Boxes();
  const front = wallsOfRing(FRONT), rear = wallsOfRing(REAR);
  // the front part: B0-B1, B1-B2, B2-A4, A4-A5, A5-R_E (k 0 to 4) are outside; R_W-B0 (k 6) shows over the hall
  for (const w of front) {
    if (w.k === 5) continue;
    if (w.k === 3) {
      // the colonnade: the glass from the lobby's top, the lobby set back, its soffit, the piers
      curtain(boxes, w, 30 + w.k, 0, w.l, LOBBY, FRONT_TOP, { floors: FLOORS });
      curtain(boxes, w, 40 + w.k, 0, w.l, FOOT, LOBBY, { d: -LOBBY_BACK, row: LOBBY - FOOT, col: 2.6, share: 0 });
      across(boxes, "claddingPale", w, 0, w.l, -LOBBY_BACK, 0.02, LOBBY - 0.04);
      end(boxes, "screenGrey", w, 0.02, -LOBBY_BACK, 0, FOOT, LOBBY);
      end(boxes, "screenGrey", w, w.l - 0.02, -LOBBY_BACK, 0, FOOT, LOBBY, true);
      for (let i = 0; i < PIERS; i++) {
        const c = 2.4 + (i * (w.l - 4.8)) / (PIERS - 1);
        boxes.add("screenGrey", w.p, w, c - 0.45, c + 0.45, -1.3, -0.4, FOOT, LOBBY + 0.01);
      }
    } else curtain(boxes, w, 30 + w.k, 0, w.l, FOOT, FRONT_TOP, { floors: FLOORS });
  }
  roof(boxes, "screenGrey", FRONT, FRONT_TOP);
  // the band along the sloping top of the faces that show it (B0 to R_E), standing proud of the glass
  for (const w of front) {
    if (w.k > 4) continue;
    const s0 = w.k === 0 ? 0 : -BAND.proud, s1 = w.l + BAND.proud;
    const top = { at: (x, z) => bandTop(x, z) + BAND.over, cuts: FRONT_TOP.cuts };
    const low = { at: (x, z) => bandTop(x, z) - BAND.depth, cuts: FRONT_TOP.cuts };
    upright(boxes, "screenGrey", w, s0, s1, BAND.proud, low, top);
    strip(boxes, "screenGrey", w, s0, s1, -0.3, BAND.proud, low, false);
    strip(boxes, "screenGrey", w, s0, s1, -0.3, BAND.proud, top, true);
  }
  // the rear part, the full height
  for (const w of rear) curtain(boxes, w, 50 + w.k, 0, w.l, FOOT, REAR_TOP - 0.6, { floors: FLOORS });
  roof(boxes, "roofGrey", REAR, flat(REAR_TOP - 0.6));
  // its parapet: a silver coping 0.6 m tall round the top, just proud of the glass
  for (const w of rear) {
    upright(boxes, "screenSilver", w, -0.3, w.l + 0.3, 0.05, REAR_TOP - 0.7, REAR_TOP);
    upright(boxes, "screenSilver", w, 0, w.l, -0.35, REAR_TOP - 0.6, REAR_TOP, true);
  }
  for (const w of rear) strip(boxes, "screenSilver", w, -0.3, w.l + 0.3, -0.35, 0.05, flat(REAR_TOP), true);
  // plant on the roof (panorama 85: small boxes over the rear part)
  const [rw, re, t6, t7] = REAR;
  for (let i = 0; i < 4; i++) {
    const f = 0.2 + 0.18 * i, g = 0.35 + 0.3 * hash(7, i);
    const x = t7[0] + f * (t6[0] - t7[0]) + g * (rw[0] - t7[0]) * 0.8, z = t7[1] + f * (t6[1] - t7[1]) + g * (rw[1] - t7[1]) * 0.8;
    boxes.box("grey", x - 1.6, x + 1.6, REAR_TOP - 0.7, REAR_TOP + 1.8 + hash(8, i), z - 1.2, z + 1.2);
  }
  boxes.flush(b);
}
