# Engineering contract (read before writing code)

Qiaoyu Building (侨裕楼, School of Foreign Studies), Xianlin campus (`WAY-187956613` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 269.3 east, -139.9 north of the campus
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

## The heights (all estimated; each is a constant in `parts/common.js` with what it was read from)
y = 0 is the court's ground at the door's anchor (3, -3); the photographs show the court and the roads round the
building nearly level.

| What | Height | Read from |
| --- | --- | --- |
| Wings (west, its turn, south): four storeys | floors 0, 4.2, 7.8, 11.4; roof 15.0; parapet 15.7 m | storeys counted in panoramas 7, 55, 72; panorama 7's top edges 15 to 16.4 m at its fitted place |
| The two towers of the main front: five storeys | roof 18.9; parapet 19.6 m | panorama 55 (four rows of loggias over a hidden ground storey, top 18 to 20 m at its fitted place); panorama 72 (top 1.29 times the wing's over the camera, 20.5 m) |
| East wing: three storeys | first floor 3.8; glazed storey 7.8 to 11.4; slab top 12.0 m | panorama 7 (its top 12.4 m over its foot at 22 m) |
| Passage bridges | decks at the wings' floors 4.2, 7.8, 11.4; roof slab at 15.0 m | panorama 7 |
| Walls' foot | `FOOT` -4.0 m | `pack.py ground` at the door (see the config's note) |

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the cores of the wings, the south wing, the two towers and the east wing | the outline; the masses' splits from panoramas 7, 55, 72 |
| roof | `parts/body.js` | flat grey roofs, pale copings, the towers' parapets, the east wing's thin pale roof slab | panoramas 7, 55, 72 show the edges only |
| walls | `parts/walls.js` | grey brick wings with loggias in pairs (red panel, white rail, dark hood); the south wing's plain windows in pairs; the towers' smooth grey walls with narrow windows, the south tower's loggia column and red strip, the west tower's red panel; the east wing's brick lower storeys with red jambs and its glazed top storey | panorama 7 (court faces), 55 (main front, south tower), 72 (north-west face, west tower); unseen faces by the same rules |
| entrance | `parts/entrance.js` | the portal of pale stone on the main front with its glazed wall, band, cornice, landing and step; the court entrance's glazed ground storey between dark columns under a thin canopy | panorama 55 (portal), panorama 7 (court entrance) |
| passage | `parts/passage.js` | the passage through the south wing: three red bridges at each end, the top ones with a white rail under a red roof slab | panorama 7, panorama 55 |

## Where the outline and the photographs disagree
- The west corner (A4) is square on the outline; panorama 72 shows a face square to its view between the north-west
  face and the main front. It is drawn as a corner cut 4.25 m along each side (inside the outline).
- Panorama 7 shows, through the court's open north side, a low structure of about two storeys with a red band, at
  about x 10 to 31, z -35, between the west wing's north end (A2) and the east wing's north end (A8): perhaps a link
  that closes the court. The outline has nothing there; it is not drawn. Not sure.
- The passage through the south wing (about x -7 to -2) is open ground under bridges; the outline runs across it.
