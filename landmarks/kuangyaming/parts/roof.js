// The eave and the roof: a deep flat eave all round, its soffit pale and its fascia white (panorama 72 from under
// it, panorama 40 from the west), and over it a hipped roof of dark grey on each of the U's three bars (panorama 40),
// all at one slope.
import { Boxes, inset, pitchedRoof, prism } from "../../kit/plan.js";
import { A0, A1, A2, A3, A4, A7, ARM_NW, ARM_SE, BAR, EAVE, OUTER, ROOF, SOFFIT, uv } from "./common.js";

export function roof(b) {
  prism(b, inset(OUTER, -EAVE.out), SOFFIT[0], SOFFIT[1], "claddingPale");
  prism(b, inset(OUTER, -(EAVE.out + EAVE.thick)), EAVE.fascia[0], EAVE.fascia[1], "paint", [[...inset(OUTER, -EAVE.out)].reverse()]);
  const x = new Boxes();
  const rise = (width) => (width / 2 + ROOF.over) * ROOF.slope;
  pitchedRoof(x, "roofDark", [A1, A2, uv(60.4, BAR), uv(0, BAR)], ROOF.y, rise(BAR), { over: ROOF.over });
  // the arms' roofs start over the bar's ridge, so that their hipped ends are under the bar's slopes and their ridges
  // come out of its north-east slope with a valley each side, as an L's roof does
  const m = BAR / 2;
  pitchedRoof(x, "roofDark", [uv(ARM_NW[0], m), uv(ARM_NW[1], m), A7, A0], ROOF.y, rise(ARM_NW[1] - ARM_NW[0]), { over: ROOF.over });
  pitchedRoof(x, "roofDark", [uv(ARM_SE[0], m), uv(ARM_SE[1], m), A3, A4], ROOF.y, rise(ARM_SE[1] - ARM_SE[0]), { over: ROOF.over });
  x.flush(b);
}
