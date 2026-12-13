# Engineering contract (read before writing code)

Zhu Gongshan Building (朱共山楼), Xianlin campus (`RELATION-2524611` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 317.7 east, -632.4 north of the campus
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

## Heights (all estimated; `parts/common.js` gives each its source)
| what | metres over the door | read from |
| --- | --- | --- |
| `FOOT`, the walls' foot | -1.2 | `pack.py ground`: the map's ground under the outline 0.0 to 2.0 m over the door's |
| `FLOOR`, the ground floor | 1.35 | panorama 71: about nine steps up to the doors |
| `STOREY` | 4.2 (five storeys) | storeys counted in panoramas 71 and 24; panorama 71's rows of the upper three storeys |
| `ROOF`, the roof's slab | 22.35 | `FLOOR` + 5 storeys |
| `TOP`, the parapet's top | 24.6 | panorama 71 (+24.5°, 24 to 27 m by its recorded or fitted place), panorama 24 (+18.8°, 24 to 25.5 m); the storey count trusted over the taller readings |
| `ENTRY.top`, the portal's top | 9.25 | panorama 71: about 9.1 m |

## What is drawn, and from what
| part | file | what | source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the dark glass core the openings show, CORE behind every wall | panoramas 71, 24 |
| roof | `parts/body.js` | the flat roof behind the parapet | not seen: plain |
| faces | `parts/faces.js` | every wall: plain warm grey-brown, a deep opening a bay with two windows, a red strip between, a grille at the foot; narrow windows on the west front's north part; the parapet's coping | west front: panorama 71; south face: panorama 24; north, east and court: by the same rule |
| entrance | `parts/entrance.js` | the granite portal with its slab, doors and timber panel; the two-storey recess behind dark bars; the landing and nine steps | panorama 71's close cuts; place along the front from panoramas 71 and 24 |

Not drawn: the school's name on the parapet (words), the forecourt's lamp columns, trees. Reported, not drawn:
panorama 24 may show the part east of the south face's notch (x 36 to 52) about a metre lower.
