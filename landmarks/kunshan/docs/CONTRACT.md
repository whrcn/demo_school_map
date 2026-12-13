# Engineering contract (read before writing code)

Kunshan Building (昆山楼), Xianlin campus (`RELATION-2524612` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 324.5 east, -549.8 north of the campus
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

## Heights (all estimated; `parts/common.js` says what each was read from)
| What | Height over the door (m) | From |
| --- | --- | --- |
| The walls' foot, `FOOT` | -6.0 | `pack.py ground`: the map's ground under the outline is 5.0 m below to 1.8 m above the door's |
| Ground floor, `FLOOR` | 0.45 | three steps before the entrance (panorama 31: the glazed storey a little over the path) |
| Storeys | 5 of 4.2 | OpenStreetMap's building:levels 5; panorama 63's rows and bays |
| Openings | floor + 0.75 to floor + 3.95 | panorama 63's closest cut: openings about three quarters of a storey, a band of about 1 m between rows |
| Roof's slab, `ROOF` | 22.0 | under the parapet; not seen |
| Parapet's top, `TOP` | 24.2 | panorama 63: 3.0 m over the top row's heads; its angles with the plan's distances give 25 to 31 m |

The whole outline is drawn at one height: panorama 63 sees nothing that shows the south-west wing lower.

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the dark glass behind every opening (a solid core inside the outline and round the court) | rule |
| roof | `parts/body.js` | a flat grey slab behind the parapet | not seen; plain |
| faces | `parts/faces.js` | every wall: smooth dark grey, one deep opening a bay on each storey, a grey panel and a dark rail across each opening's foot, a coping; on the west front the first bay at the north end plain | panorama 63 (west front, two top rows); the north, south and east faces, the wing and the court by the same rule |
| entrance | `parts/entrance.js` | the west front's ground storey: pale grey stone piers with tall glazed openings in dark frames, a wider glazed entrance over two bays, a landing and three steps | panorama 31, through trees; the entrance's place within that panorama's error |
