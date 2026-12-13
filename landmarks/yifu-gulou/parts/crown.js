// The name block: the tower's north-east part, which rises over the main roof (201, 202, 206, 208, 209, 210). Its east
// face is the name wall, blank from the foot to the top (the name, 逸夫館, in gold down it, is not drawn). Over the
// main parapet its four walls go on up as an open frame: in each a pair of wide openings under a deep top band,
// a post between them (210: on the east face; 201, 206: on the south and north faces). Inside, a flat deck under
// the openings (assumed: through them the photographs show only rails and sky). Its west side is not seen and is
// drawn as the others.
import { B, BACK, Boxes, DECK, FOOT, NB, OPEN, ROOF, TOPN, inset, orient, prism, punched, wall } from "./common.js";

const W = "paint", T = 0.4;

/** A frame wall's two openings (210: margins 1.1 m, a post of 0.8 m between). */
const openings = (s0, s1) => {
  const o = (s1 - s0 - 3.0) / 2;
  return [[s0 + 1.1, s0 + 1.1 + o, ...OPEN], [s1 - 1.1 - o, s1 - 1.1, ...OPEN]];
};

/** A frame wall from s0 to s1 along w, y0 to the top, T thick: whole under and over the openings, cut between. */
function frameWall(x, w, s0, s1, y0) {
  x.add(W, w.p, w, s0, s1, -T, 0, y0, OPEN[0]);
  punched(x, w, { s0, s1, d0: -T, y0: OPEN[0], y1: OPEN[1], holes: openings(s0, s1) });
  x.add(W, w.p, w, s0, s1, -T, 0, OPEN[1], TOPN);
}

export function crown(b) {
  const x = new Boxes();
  const [, B1, , , B4, B5, B6] = B;
  // the name wall, from the foot to the top, with the frame's openings near its top
  const e = wall(B5, B6);
  frameWall(x, e, 0, e.l, FOOT);
  // the deep wall behind it up to the main roof, as the tower's other walls
  x.add(W, e.p, e, 0, e.l, BACK, -T, FOOT, ROOF);
  // the frame's north side on the north face's line, from its east end; its south side on the line of the bay's
  // face (B4 to B5) carried west; its west side
  const n = wall(B6, B1), nl = NB.x1 - NB.x0 - 0.1;
  frameWall(x, n, 0, nl, ROOF + 0.05);
  const s = wall(B4, B5), sx = NB.x0 - B4[0];
  frameWall(x, s, sx, s.l, ROOF + 0.05);
  const wq = [NB.x0, B4[1] + ((B5[1] - B4[1]) * sx) / (B5[0] - B4[0])], wp = [NB.x0, B6[1] + ((B1[1] - B6[1]) * (B6[0] - NB.x0)) / (B6[0] - B1[0])];
  const wv = wall(wp, wq);
  frameWall(x, wv, 0, wv.l, ROOF + 0.05);
  x.flush(b);
  // the blank storey inside the frame and the deck on it
  const ring = orient([wq, B5, B6, wp]);
  prism(b, inset(ring, T), ROOF + 0.05, DECK, W);
  prism(b, inset(ring, T - 0.1), DECK, DECK + 0.12, "roofGrey");
}

