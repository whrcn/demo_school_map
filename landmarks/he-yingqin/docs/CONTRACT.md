# Engineering contract (read before writing code)

Former Residence of He Yingqin (何应钦公馆旧址), Gulou campus (`WAY-88779169` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16821 east, -6963.1 north of the campus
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

## The building's own frame
The outline is square to within 5 cm. The parts are drawn in a frame square to it (`parts/common.js`, `LOCAL`):
u along the south front from its west end (A1) east, w to the south (w <= 0 inside), y up; the Builder turns it
into the map's. In it the outline is u 0 to 15.33 along the front, w 0 to -9.52 west of u = 6.24 and to -13.92
east of it.

## Heights (all estimated; metres over the ground at the door)
| What | Height | Read from |
| --- | --- | --- |
| Ground floor | 0.45 | three low steps to the door (29, 157) |
| Eaves of the main and the tall gabled blocks | 7.4 | 29 by scale: two house storeys of about 3.5 m (the eaves 7.0 m over the floor, about 86 px a metre); 22 by ratio to the arcade |
| Main gable's apex | 8.9 | 29: about 23 degrees (28 agrees) |
| Tall gabled block's apex | 9.4 | 22, 27: about 40 degrees |
| Upper round-headed windows | 5.25 to 6.95 | 29 by the same scale |
| Ground windows / door's crown | 1.3 to 3.2 / 2.75 | 1, 29 |
| Low wing's parapet | 4.7 | 29 (365 px over the sill) |
| Wing's French windows' crowns / lattices | 2.95 / 3.6 to 3.95 | 29, 157 |
| Room on the wing | 7.2 | 29: its eave at the main gable's foot |
| Arcade's cornice / arches' crowns | 3.5 / 2.85 | 22, 23: the gabled block's eaves about 2.1 times as high |
| Tower's cornice / finial's top | 9.8 / about 11.6 | 22, 27 |
| Back block's eaves | 3.9 | not seen: one storey, from a low roof beyond the gabled block in 22 |
| Walls' foot (`FOOT`) | -1.0 | pack.py ground: the map's ground 0.3 m below to 1.5 m above the door's |

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| Walls | `parts/walls.js` | the render of every block from `FOOT`, cut round the openings; gables; the room's round corner as six short walls | 1, 22, 27, 28, 29 (north and east: by rule) |
| Openings | `parts/openings.js` | windows and doors set back with dark green frames, bars and grey sills; the wing's dark lattices | 1, 29, 157, 22 |
| Roofs | `parts/roofs.js` | the main block's low gable, the gabled block's steep one, the arcade's lean-to, the back block's hipped roof (not seen); tiles' rolls; cornices on small blocks | 22, 23, 27, 1 |
| Arcade | `parts/arcade.js` | its floor, the step round it, the piers' grey bases, its ceiling | 22, 23 |
| Wing | `parts/wing.js` | the parapet's coping, the roof terrace, the room's flat roof with its band of blue tiles, the plaque's plain panel | 29, 1, 157 |
| Tower | `parts/tower.js` | cornice, pyramid roof, finial | 22, 27, 1 |
| Entrance | `parts/entrance.js` | the landing and three steps, the grey brick band round the door | 29, 157, 1 |
