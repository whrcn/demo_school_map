# Engineering contract (read before writing code)

International College (国际学院), Xianlin campus (`WAY-187964911` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 96.6 east, -790.9 north of the campus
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

## The building as drawn
An L of OpenStreetMap's outline: a west wing on the road, running north and south, and a south wing running east
from its south end round a garden court. The west wing and the south wing's west part are five storeys; the south
wing's east end (about 13 m) is two. Its parts are cut by a line square to the south wing, 51.5 m east of the
south-west corner along the south face (`SPLIT` in `parts/common.js`). The outline seems right: every face the
photographs show lies where it puts it, within the panoramas' uncertainty. The low dark links to the Zuo Dijiang
Building on the north-east are outside the outline and are not drawn.

## Heights (all estimated, metres above the ground at the door)
| What | Height | Read from |
| --- | --- | --- |
| ground floor | 0.45 | three steps up from the forecourt (panorama 77) |
| louvred window band of the ground storey | 0.9 to 3.6 | panoramas 77, 26 |
| top of the red podium | 6.4 | panorama 77: +17.3° at 15.9 m (6.6); panorama 26: 6.3 |
| underside of the grey storeys | 8.5 | panorama 77: +24.1° (8.7); panorama 26: 7.7 to 8.5 |
| the grey storeys' window bands | 10.0-12.6, 14.15-16.75, 18.3-20.9 | panorama 77: 10.0-12.4, 14.2-17.1, 18.5-21.0; panorama 26: 10.3-13.0, 14.3-17.4, 18.0-20.6 |
| top of the parapet (`TOP`) | 23.4 | panorama 77: +54.6° at 15.9 m (24.0); panorama 26: +31.2° at 35.7 m (22.4); panorama 2: +14.8° at 80 to 88 m (21 to 25) |
| the low east part's parapet | 8.4 | two storeys (panorama 23, close by); panorama 88 sees its top about 7.5 m up |
| the roofs' slabs | 21.9 and 8.0 | not seen; under the parapets |

Storeys: two in the podium (0.45 and 4.6), three grey ones over it (floors 9.1, 13.25, 17.4, about 4.15 m apart).
The map's own block is 18 m from five levels in OpenStreetMap, which agrees on five storeys.

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| `body` | `parts/body.js` | the dark glass behind every opening; the podium's rounded north-west corner; the entrance's recess cut into it | the outline; panoramas 77, 26 |
| `roof` | `parts/body.js` | the flat roofs behind the parapets | not seen: plain grey |
| `faces` | `parts/faces.js` | the red brick podium (louvred band, red band, ledge, dark glass strip with mullions, soffit) on the west front, the north end and both court faces; the grey brick storeys with their woven projecting piers and blocks (red edges under the blocks), the glazing between them; the south face and the low east part grey to the ground | panoramas 77 (west front, close view of the grey storeys), 26 (north-west corner, the rounded podium corner), 2 and 11 (north end), 88 (court), 23 (the south face's east end and the low part) |
| `entrance` | `parts/entrance.js` | the main entrance's recess, its glass wall and frames, its ceiling, the side door, the platform and three steps | panorama 77 |
