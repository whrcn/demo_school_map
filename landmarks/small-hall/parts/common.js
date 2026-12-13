// The sizes every part shares. Each says where it comes from. Nanjing has no LiDAR that anyone can open: the plan
// is OpenStreetMap's outline, and every height is estimated from photographs (docs/CONTRACT.md), so every
// number here marked "estimated" is that.
//
// The references (outside the repository, docs/ART_BIBLE.md):
//   52   Commons photograph 52 (NJU small auditoria, 2011): the east front from about 14 m before it, a little to
//        the left (south) of its axis, from beside the bell pavilion that stands before it. It shows the front
//        from the steps up to about 3.6 m above the door's sill; trees and the pavilion's roof hide everything
//        higher and both corners. Its scale comes from the brick courses (about 65 mm a course, as old grey
//        Chinese brick): about 143 px a metre at the wall on the 2048 px original. Checks: the round windows'
//        rings then end 0.6 m inside the corners of a 6.6 m front, the outline's short side; and nothing of the
//        wall shows past 4 m right of the door, where the lawn is seen far behind.
//   museum  historymuseum.nju.edu.cn/info/1201/10681.htm (筑言·鼓楼, NJU's history museum), in words: "单层歇山顶"
//        (one storey, a hip-and-gable roof) "覆有烟灰色筒瓦，小青砖清水砌墙身" (smoke-grey round tiles, fair-faced
//        small grey brick); "屋檐处以青砖叠涩做法代替斗栱" (corbelled grey brick under the eaves instead of
//        brackets); "底层木地板架空" (a raised timber floor), "铜钱样式通风口" (vents in the shape of coins);
//        "南立面、东立面各有出入口，均为拱形门，门前两侧分设抱鼓石，踏道中央铺设丹陛石" (a door in the south front and
//        one in the east front, both arched, a drum stone either side, a carved slab down the middle of the
//        steps); "南立面、北立面均为拱形窗；东立面开圆窗" (round-headed windows south and north; round windows in
//        the east front); "东侧原有钟亭" (the bell pavilion on the east side; rebuilt in 2002).
//   paper thepaper.cn/newsDetail_forward_9559531 (NJU's own account, 2020): "主入口南向" (the main door faces south).
//   wiki zh.wikipedia.org, 金陵大学小礼拜堂: the Twinem Memorial Chapel, by Qi Zhaochang, for about a hundred
//        people, opened at Easter 1933; 90 m² built. (金陵大学旧址 gives 1923.)
//   No panorama shows it: 91 and 50 see only the trees round it from 190 m north, 1 sees other buildings.

/** The unit's centre on the campus map (public/data/nju/campus.json, WAY-187808012), map metres east and north of the
 * campus origin. The model's frame is the map's about this point: x east, y up, z south. */
export const CENTRE = [-16756.1, -6933.6];

/** OpenStreetMap's outlines (© OpenStreetMap contributors, ODbL) in the model's frame, [x, z], each ring
 * anticlockwise on the map (outward is to the right of the way a wall goes: ../kit/plan.js, frameOf). */
export const RINGS = {
  // A: 小礼堂 (WAY-187808012); the map's block is 6.5 m high (estimated, not measured)
  "WAY-187808012": { outer: [[-5.2, 4.1], [6.3, 2.3], [5.2, -4.2], [-6.2, -2.3]], holes: [], mapHeight: 6.5 },
};
// The outline is a rectangle 11.6 by 6.6 m (77 m², against the 90 m² built, which takes in the steps), its long way
// turned 9 degrees from east. It agrees with the words (a hall facing south, its ridge east-west, a door in the
// south front and one in the east) and with 52 (the east front 6.6 m wide).

// ---- heights, metres above the ground at the foot of the south door's steps (y = 0); all estimated -----------
/** The walls go down to here. `pack.py ground` at the door (0.89, 5.10): see docs/CONTRACT.md. */
export const FOOT = -1.0;
/** The floor and the doors' sills, at the top of the steps: five risers (52: 0.94 m by the brick's scale; five of
 * 0.18 m). The floor is raised over a void (museum). */
export const FLOOR = 0.9;

/** The doors: round-headed (52, the east door: 1.53 m wide between the stone surround's inner edges, 2.75 m from
 * the sill to the crown, a half circle over upright jambs). `band`: the pale stone surround round it, 0.32 m wide
 * (52: 0.27 to 0.38), standing out of the brick (assumed 7 cm). The leaves stand back in the opening (52: the
 * right reveal shows, about 0.3 m deep), solid to `solid` over the sill. The south door is drawn the same: the
 * museum gives it the same kind; the "structure round three sides" over it, which it names, is not drawn, its
 * form being unknown. */
export const DOOR = { w: 1.53, crown: FLOOR + 2.75, band: 0.32, proud: 0.07, back: 0.3, solid: 0.95 };
/** The east front's two round windows either side of the door (52: the right one's ring 0.5 m in radius, 0.19 m
 * wide, its middle 2.2 m from the door's axis and 2.05 m over the sill; the left one is behind a tree, the same). */
export const OCULUS = { c: 2.2, y: FLOOR + 2.05, r: 0.5, ring: 0.19 };

/** The walls stand to here, the top course of the corbelled eaves (museum: corbelled brick, no brackets). Not
 * seen: 52 shows the east front's brick up to 3.6 m over the sill with no eaves in it. A single room for a hundred
 * people is given walls 4.5 m over its floor (assumed). */
export const WALL_TOP = FLOOR + 4.5;
/** The corbelling under the eaves: three courses, each standing `step` out of the one under it. */
export const CORBEL = { n: 3, h: 0.13, step: 0.05 };
/** The roof: hip-and-gable (museum), round tiles, the ridge the long way. `over`: the eaves stand out of the walls;
 * `y` is set in roof.js so that the slope passes just over the walls' top; `rise`: the tiles under the ridge above
 * the eaves' edge (about 30 degrees on average, as 大礼堂's); `end`: the gables stand this far in from the eaves'
 * ends; `ridge`: the ridge's own height; `lift`: the corners' turn-up. All assumed: no picture shows the roof. */
export const ROOF = { over: 0.55, rise: 2.4, end: 1.5, ridge: 0.35, lift: 0.35 };

/** The round-headed windows of the south and north fronts (museum: "拱形窗"; not seen, so drawn by the rule of
 * the doors: a round head in a pale surround, on a pale sill): 1.0 m wide, the sill 1.3 m over the floor, the crown
 * 3.3 m. Where: s along the hall from its middle; the south front's door takes the middle. The west front has
 * neither door nor window in the museum's words and is drawn blank. */
export const SIDE_WIN = { w: 1.0, y0: FLOOR + 1.3, crown: FLOOR + 3.3, band: 0.2, south: [-3.5, 3.5], north: [-3.5, 0, 3.5] };

/** The steps before each door (52, the east door: five risers between two stone cheeks; the steps 3.25 m wide
 * between them, the cheeks about 0.5 m wide; a carved stone slab 1.1 m wide down their middle; museum: the same at
 * the south door). The treads (0.3 m) and the landing before the door (0.4 m) are assumed: 52 looks down the
 * steps' length. */
export const STEPS = { n: 5, tread: 0.3, landing: 0.4, half: 1.625, cheek: 0.5, slab: 0.55 };

// ---- walls ---------------------------------------------------------------------------------------------------
/** The brick skin's thickness. */
export const SKIN = 0.45;
