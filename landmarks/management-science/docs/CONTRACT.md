# Engineering contract (read before writing code)

Shaw Management Science Building (逸夫管理科学楼), Gulou campus (`WAY-88779104` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -17052.9 east, -6640.3 north of the campus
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

## Heights (all estimated; `parts/common.js`)
No photo sphere stands within 250 m, so no height is read from an angle at a known distance. Storeys are counted on
the east face's middle window column in Commons 163: 22 in all, three in the granite base, sixteen more in the white
tower, the top three only in the core at the east end, then a glazed top. Storey heights are assumed for a teaching
and office tower and checked by scale in 163 (its camera's lens, its pitch from the converging verticals, the base's
width taken as the outline's): the rows come out 4.2 to 4.6 m apart, so the heights below may be a few metres low.

| what | y (m) | from |
| --- | --- | --- |
| walls' foot (`FOOT`) | -5.0 | `pack.py ground` at the door: the map's ground falls 4.2 m to the south-west corner |
| ground storey | 0 to 5.4 | assumed; 163: the door's storey |
| base's top (granite) | 14.4 | three storeys (5.4 + 4.5 + 4.5), 163 |
| main roof / parapet | 81.6 / 82.8 | storey 19's top: 163, the sides of the east face stop three storeys under the core's top |
| crown | 81.4 to 87.0 | 160: about a storey and a third over the top storey |
| caps over the loggias | to 85.0 | 160: lower and smaller than the crown |
| core's roof / parapet | 94.2 / 94.8 | storey 22's top, 163 |
| glazed top's rim | 100.6 | 163: about a storey and a half of glass over the core |

## Plan
The outline is a rectangle within 0.1 m (45.2 by 24.5 m, turned 1.65 degrees). Everything is drawn in its own frame
(`xz`, `box`, `fbox` in `common.js`). The base fills it. The tower over the base is 18.4 m deep, 0.6 m in from the
north side and 5.5 m in from the south side (163, by scale), and runs the whole length. OpenStreetMap's outline is
then the base's, not the tower's: the outline is right for what it holds, but the tower is narrower than it (read
from one photograph, with moderate confidence).

## What is drawn, and from what

| part | file | what | source |
| --- | --- | --- | --- |
| base | `parts/base.js` | three storeys of grey granite over the whole outline, a ledge at their top, the south part's flat roof and parapet; on the east face the window column and two dark slits, on the west face the same; on the south and north faces windows under the tower's bays | 163 (east face); the other faces by rule |
| tower | `parts/tower.js` | the long faces' strips (broad white piers, bays of two windows, the middle strip's wide windows between slatted dark louvres, loggia columns with rails, the plain name wall); the end faces' window column and slits; the core's three storeys over the roof | 158, 160, 161 (south face); 163 (east face, core); the north and west faces by rule |
| top | `parts/top.js` | the flat roof; the dark panelled crown standing out over the south face's middle; the dark caps over the four loggia columns; the core's glazed top with its flared dark rim | 158, 160, 161, 163 |
| entrance | `parts/entrance.js` | the glass door's frames at the foot of the east face and two low steps | 163 |
