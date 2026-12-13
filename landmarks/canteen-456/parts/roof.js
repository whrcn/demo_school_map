// The roof: flat behind grey parapets, and the deep grey slab that overhangs the whole east front between the
// south block and a grey fin at the north end (panoramas 48, 9, 12). Over the porch the slab is open between
// beams, over the glass canopy.
import * as THREE from "three";
import { Boxes, inset } from "../../kit/plan.js";
import { A12, FOOT, FRONT, OUTER, OVER, ROOF, S, SOFFIT, TOP } from "./common.js";

export function roof(b) {
  // the flat roof, its edge inside the parapets' skin
  const shape = new THREE.Shape(inset(OUTER, 0.4).map(([x, z]) => new THREE.Vector2(x, -z)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);
  g.translate(0, ROOF - 0.3, 0);
  b.add(g, "roofGrey");

  const boxes = new Boxes();
  const add = (m, s0, s1, d0, d1, y0, y1) => boxes.add(m, A12, FRONT, s0, s1, d0, d1, y0, y1);
  // the slab over the front, from inside the south block's side to inside the fin
  add("grey", -0.25, S.north - 0.3, -0.3, OVER, SOFFIT, TOP + 0.05);
  // the fin at the north end: the north face carried out to the slab's edge (panorama 48)
  add("grey", S.north - 0.85, S.north, -0.5, OVER + 0.05, FOOT, TOP);
  // the beams over the porch, each from the slab back into the wall behind it
  const [p0, p1] = S.porch;
  for (let i = 0; i < 7; i++) {
    const s = p0 + 0.7 + (i * (p1 - p0 - 1.4)) / 6;
    const back = s <= S.back ? -S.notch : (-S.notch * (p1 - s)) / (p1 - S.back);
    add("grey", s - 0.25, s + 0.25, back - 0.3, -0.2, SOFFIT + 0.4, TOP - 0.05);
  }
  boxes.flush(b);
}
