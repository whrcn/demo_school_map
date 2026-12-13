# Engineering contract (read before writing code)

School of Liberal Arts (文学院), Xianlin campus (`RELATION-2531767` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 153.3 east, -155.7 north of the campus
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
| What | Height over the door (m) | Read from |
| --- | --- | --- |
| The road at the foot of the entrance's steps (the door) | 0 | the model's datum |
| The ground floor (the entrance's platform) | 0.9 | panorama 72: three or four steps, the platform's top 1.5 degrees under the eye at 19 m |
| The grey wings' floors | 0.9, 5.3, 9.5, 13.7 | four storeys counted in panoramas 72 and 40; a teaching block's storey of 4.2 m (ground storey 4.4) |
| The roof's slab, the parapet's top | 17.4, 18.3 | panoramas 72 and 40 both put the parapet at 4.13 storeys (in tan of the elevation, against the loggias' floors at 1.05, 2.05 and 3.06 storeys) |
| The red wing: soffit, two rows of windows, red band | 4.9-5.5, 6.6-11.0, 12.5-16.9, 16.9-18.3 | panorama 40: two tall storeys as tall together as the grey wings' three beside them |
| The towers: shoulders, ridge | 18.9, 23.4 | panoramas 72 and 40: the hipped tops start at the parapet's height and rise about 0.8 storey, their slopes about 45 degrees |

Read with the plan's distances, the angles of both panoramas give storeys of 5.4 m and a parapet some 22 m up,
which no building of this kind has: their recorded places are likely some metres nearer the walls than recorded. The
heights may therefore be some 20 per cent low; the proportions are the photographs'.

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the core of the ring (the solid the openings show at their backs), cut back behind the red wing's recessed ground storey | the outline; panorama 40 |
| roof | `parts/body.js` | the flat roof behind the parapets | none (not seen; plain) |
| towers | `parts/body.js` | three corner towers (west, north-east, south-east over the south wing) with steep hipped tops of grey brick | panoramas 72 and 40; the south-east one's plan by rule |
| grey | `parts/grey.js` | the grey brick walls: a ground storey of windows, a pale string course, three storeys of loggias in pairs (red panel and glass door at the back, white railing, dark grey hood); the west tower's north-west face with one column of loggias and narrow windows | panorama 72 (east front), panorama 40 (west tower); the other faces by the same rule |
| red | `parts/red.js` | the red wing on the north-west face and its court face: red brick piers and band, grey brick between, two rows of tall windows with grey heads, a grey soffit over a recessed glazed ground storey; the long front's piers come down as columns, the main block's only at its broad piers | panorama 40; the court face by the same rule |
| entrance | `parts/entrance.js` | the stone portal on the east front: two broad piers with sunk panels, lintel with a blank name board, hipped roof of dark tiles with a raised ridge; a glass wall in a dark red grid behind it; platform and steps | panorama 72 |
