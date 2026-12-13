// The School of the Environment, Xianlin campus: the frame, the outlines, the building's own axes and the sizes.
// x east, y up, z south, in metres about the unit's centre. y = 0 is the ground at the door (config).
export const CENTRE = [-500.6, -43.2];

// The map's outlines (OpenStreetMap), anticlockwise on the map. The model is drawn on them, squared to the
// building's own axes: no corner moves more than 0.4 m.
export const RINGS = {
  "RELATION-2534398": { outer: [[-74.5, -13.3], [-53.9, 54.5], [11.8, 34.7], [5.9, 16.9], [-2.9, -13.9], [29.9, -23.8], [38.9, 7.6], [44.7, 24.9], [61.1, 19.9], [59.1, 13.0], [112.4, -3.0], [107.8, -18.4], [50.4, -1.2], [43.0, -25.7], [65.8, -32.6], [59.5, -53.5]], holes: [[[-55.1, 5.7], [-54.3, 8.5], [-47.9, 6.6], [-42.7, 23.8], [-49.2, 25.7], [-48.3, 28.7], [-7.9, 16.6], [-14.9, -6.4]]], mapHeight: 10 },
  "WAY-608727831": { outer: [[43.0, -25.7], [50.4, -1.2], [73.0, -8.0], [65.8, -32.6]], holes: [], mapHeight: 6.5 },
  "WAY-608727832": { outer: [[7.1, 19.1], [40.1, 9.9], [38.9, 7.6], [5.9, 16.9]], holes: [], mapHeight: 6.5 },
};

// The lowest the walls go: below the map's ground at the lowest corner (pack.py ground: lowest -8.0 m).
export const FOOT = -9;

// The building's own axes. s runs along the north face from its west corner (A0), d runs "south" across it.
export const O = [-74.5, -13.3];
export const U = [0.9578, -0.2873];
export const V = [0.2873, 0.9578];
/** The model's [x, z] of the point s along and d across. */
export const at = (s, d) => [O[0] + U[0] * s + V[0] * d, O[1] + U[1] * s + V[1] * d];
const neg = (a) => [-a[0], -a[1]];
// A wall seen from outside: x runs to the viewer's right from its left end, d out of the wall.
export const wallS = (d, s0, s1) => ({ p: at(s0, d), t: U, n: V, l: s1 - s0 });
export const wallN = (d, s0, s1) => ({ p: at(s1, d), t: neg(U), n: neg(V), l: s1 - s0 });
export const wallW = (s, d0, d1) => ({ p: at(s, d0), t: V, n: neg(U), l: d1 - d0 });
export const wallE = (s, d0, d1) => ({ p: at(s, d1), t: neg(V), n: U, l: d1 - d0 });
/** The whole plan as one frame: a box by s, d and y. */
export const AX = { p: O, t: U, n: V };

// Heights, in metres above the ground at the door (the east plaza).
// Six storeys stand on every face (counted in panoramas 38, 69, 64 and 10): a grey brick base storey and five
// more. The storey height is estimated from the 4 m bay; the roof then fits the angles measured in panoramas
// 37 (parapet +25 to +27 m) and 10 (top +24.4 m). In panorama 64 the wings' tops and the glass block's top
// stand at the same angle (+34 to +37 degrees, 35 to 41 m away): about 29 m above the panorama, which stands
// about 4 to 5 m below the door (pack.py ground: -4.6 to -5.6 there), so the parapet at +24.7 fits.
export const BASE = 4.2;
export const STOREY = 3.9;
export const L = [0, 4.2, 8.1, 12.0, 15.9, 19.8, 23.7];
export const ROOF = 23.7;
export const PAR = 24.7;         // the parapet's top
export const NE_TOP = ROOF + 10; // the north-east stair tower (panorama 76: 10.4 m above the block's roof)
export const NW_TOP = PAR + 15;  // the glass tower on the west face (panorama 37: about 15 m above the parapet)
export const PORTAL = 15.9;      // the top of the entrance portal (three storeys above the steps, panorama 38)
export const STEPS = 4.2;        // the grand steps rise one storey (about 24 risers counted in panorama 38)
export const GLASS_IN = 0.55;    // the glass core stands this far inside the walls

// The plan squared to the axes, as [s, d], anticlockwise on the map. The passage through the north bar
// (s 78 to 93) cuts it in two.
export const PASS = [78, 93];
export const WEST = (g) => [[g, g], [g, 70.8 - g], [68.8 - g, 70.8 - g], [68.8 - g, 20 - g], [PASS[0], 20 - g], [PASS[0], g]];
export const COURT = (g) => [[13.1 - g, 23.8 - g], [13.1 - g, 26.7 + g], [19.8 - g, 26.7 + g], [19.8 - g, 44.7 - g], [13.1 - g, 44.7 - g], [13.1 - g, 47.8 + g], [55.2 + g, 47.8 + g], [55.2 + g, 23.8 - g]];
export const EAST = (g) => [[PASS[1], g], [PASS[1], 20 - g], [103 + g, 20 - g], [103 + g, 70.8 - g], [120.3 - g, 70.8 - g], [120.3 - g, 63.6 - g], [176 - g, 63.6 - g], [176 - g, 47.5 + g], [116.1 - g, 47.5 + g], [116.1 - g, 21.8 - g], [137.4 - g, 21.8 - g], [137.4 - g, g]];
export const plan = (pts) => pts.map(([s, d]) => at(s, d));
