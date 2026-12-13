# Engineering contract (read before writing code)

Small Hall (小礼堂), Gulou campus (`WAY-187808012` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16756.1 east, -6933.6 north of the campus
  origin): **x** east, **y** up from the ground at the door (`door` in the config), **z** south. No turn on the
  map (`rotationY` 0, scale 1). Walls are drawn along the outline's own lines (`../kit/plan.js`: `frameOf`,
  `wallsOf`, `Boxes`), whichever way they run.
- **The plan** is OpenStreetMap's (© OpenStreetMap contributors, ODbL): `RINGS` in `parts/common.js`.
- **The heights** are estimated from photographs (storeys counted; the angle of an edge seen from a known
  distance): each is a named constant in `parts/common.js` with what it was read from. The campus map's own
  height for the block is a rule of thumb, not a measurement.
- The walls go down to `FOOT`: the site stands the model on the map's own ground (SRTM, about 30 m between its
  points), which is coarse.

## Rules
- **Plans go anticlockwise on the map**, so that outward is to the right of the way a wall goes (`frameOf`).
- **Faces of two materials never share a plane**, front, back, top or bottom. Stand one a few centimetres proud
  of the other, end it inside the other's solid, and give each material's solids their own foot and back depth.
  `LANDMARK=<name> npx vitest run tests/landmarks.test.ts -t "faces of different"` must pass.
- **Walls go down to `FOOT`**, and what stands beside a wall (a floor, a step) goes under it.
- **Only the kit's materials** (`../kit/materials.js`). A colour the kit lacks is asked of the lead, not added.
- **Same code, same picture**: no `Math.random`; places chosen by rule come from the kit's `hash`.
- **Budget**: 80,000 triangles and 12 draw calls (one a material) for the whole model, unless the lead says
  otherwise.
- **References** stay outside the repository. No picture of them goes into a commit, an issue or a pull
  request. People, cars, banners and trees in them are not part of the model.
- **Real or absent**: what no reference shows is drawn plainly or after the faces that are shown, and the
  building's card says so (`estimated` in `placement.json`). Nothing is made up to look detailed.
- **The pipeline's stages do not run here** (`data`, `refs`, `refine`, `compare`, `place`): they need the LINZ
  LiDAR and a frame in NZTM. The model is compared with the references by eye, in the viewer's screenshots;
  `placement.json` is written by hand by `place`'s rules and says so.

## The heights (all estimated; `parts/common.js` gives each its source)
y = 0 is the ground at the foot of the main door's steps, in the middle of the south front.

| What | Height | From |
| --- | --- | --- |
| The walls' foot (`FOOT`) | -1.0 m | `pack.py ground`: the map's ground under the outline's corners is +0.3, +0.0, +0.6, +1.0 m against the door's |
| The floor and the doors' sills (`FLOOR`) | 0.9 m | Commons 52: five risers, 0.94 m by the brick courses' scale |
| The doors' crown | 3.65 m | 52: 2.75 m over the sill, a half circle 1.53 m wide |
| The round windows' middle | 2.95 m | 52: 2.05 m over the sill, 0.5 m in radius |
| The walls' top, over three corbelled courses (`WALL_TOP`) | 5.4 m | assumed: 4.5 m over the floor of a one-room hall; 52 shows brick to 3.6 m over the sill with no eaves |
| The eaves' edge | 5.3 m | the slope 0.1 m over the walls' top, 0.55 m out |
| The ridge's top | 8.07 m | assumed: a rise of 2.4 m (about 30 degrees, as 大礼堂's) and a ridge 0.35 m high |

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the brick walls, the plinth, three corbelled courses under the eaves, the dark core | 52 (east front, the brick); museum (fair-faced grey brick, corbelled eaves); the west and north walls not seen |
| openings | `parts/openings.js` | the east and south doors in pale surrounds, the leaves with their lattice; the east front's two round windows; two round-headed windows south, three north | 52 (the east door and round windows, sized by the brick); museum (a south door of the same kind, round-headed windows south and north); their number and places by rule |
| steps | `parts/steps.js` | five steps, two cheeks, the slab down their middle and two drum stones before each door | 52 (the east steps); museum (the same at the south door); treads assumed |
| roof | `parts/roof.js` | a hip-and-gable roof of round tiles, the ridge east-west, small brick gables, the ridges, turned-up corners | museum (hip-and-gable, grey round tiles); pitch, gables and corners after 大礼堂; not seen |

Sources in words: historymuseum.nju.edu.cn/info/1201/10681.htm ("museum", NJU's history museum, 筑言·鼓楼);
thepaper.cn/newsDetail_forward_9559531 (NJU's account: the main door faces south); zh.wikipedia.org, 金陵大学小礼拜堂
(Qi Zhaochang, a hundred people, opened 1933, 90 m²).

Not drawn: the bell pavilion before the east door and its platform (no outline on the map); the coin-shaped vents
the museum names (their places are not known); the structure over the south door (its form is not known); the
carving of the slabs and the drum stones.
