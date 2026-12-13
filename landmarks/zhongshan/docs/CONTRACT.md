# Engineering contract (read before writing code)

Zhongshan Building (中山楼), Gulou campus (`WAY-101178673` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16735 east, -7113.7 north of the campus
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
The outline is a rectangle to within 4 cm. The parts are drawn in a frame square to it (`LOCAL` in
`parts/common.js`): u along the south side from its west end (A1) to the east, w to the south, y up. `model.js`
sets it as the Builder's matrix, so every part is drawn in that frame and lands on the map's.

## Heights (all estimated; metres above the ground at the door)
| What | Height | Read from |
| --- | --- | --- |
| `FOOT`, the walls' foot | -1.0 | `pack.py ground`: the map's ground is 0.4 m below to 0.1 m above the door's |
| Plinth top (dark grey) | 0.9 | Commons 111, 112: about a sixth of the column's height |
| Ground floor, porch platform | 0.95 | 111: five steps up to the porch |
| Upper floor | 4.55 | two storeys of 3.6 m, a house's usual storey (storeys counted in 109, 111, 112) |
| Ground windows | 2.0 to 3.85 | 111, by scale from the column |
| Upper windows | 5.45 to 7.25 (front block 5.6 to 7.2) | 111, 112, by scale from the column |
| Columns' capitals | 7.6 | 111, 112: the columns run up both storeys |
| Entablature, cornice | 7.6 to 8.1, 8.1 to 8.32 | 111 |
| Wing's cornice | 7.7 to 7.88 | 111: level with the capitals |
| Eaves (front block, wing) | 8.36, 7.95 | 111 |
| Pediment's apex (roof's ridge) | 10.5 | 111, 112: about 2.1 m over the cornice on a 7 m front |
| Wing's hipped roof's ridge | 9.35 | not seen; a usual pitch |
| Attic on the wing's roof | eave 9.35, ridge 9.95 | 111, 109, roughly |

Widths along the front are read by proportion from 111 and 112: the front block about 7.2 m (its width about
the columns' height), the wing about 2.5 m (a third of it), the return 1.5 m. The walls therefore end about
0.9 m short of the outline's east side; the porch stands there and 1.5 m beyond it.

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| walls | `parts/walls.js` | yellow render round the L of the plan, cut round the openings; the dark grey plinth | 111, 112 (plan: OSM) |
| windows | `parts/windows.js` | glass set back, white frames with a middle bar and transom, yellow sills, iron grilles as plain bars, the porch door | 111, 112, 109; north and west by rule |
| order | `parts/order.js` | four giant round columns and one in the wing's corner, entablature, cornice on white blocks, the pediment with its raking cornices and oval window, the wing's cornice | 111, 112 |
| roof | `parts/roof.js` | the front block's red sheet roof with a plain north gable, the wing's hipped roof, its dark soffit, the small attic with an east gable | 111, 112, 109; the north end by rule |
| porch | `parts/porch.js` | platform, four round columns, arched beams, the balcony and its balustrade, five steps to the east | 111, 109 |
