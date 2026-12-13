# Engineering contract (read before writing code)

Jingwen Student Centre (敬文学生活动中心), Xianlin campus (`WAY-99814435`, `WAY-1584012239` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -47.5 east, -407.1 north of the campus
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

## The outline is coarse
OpenStreetMap's outline A (WAY-99814435) is one polygon about 150 m by 100 m. A person who knows the campus
says it covers the student centre and a theatre beside it (恩玲剧场), which the map does not outline. The
photographs do not show which mass is the theatre (see `ART_BIBLE.md`). The model cuts A into four masses
by what the photographs show (`parts/common.js`): TOWER (with B, WAY-1584012239, the tower's prow), HALL,
EAST and BACK. Nothing is drawn outside A and B.

## Heights (all estimated; `parts/common.js` says what each was read from)
| What | Height above the door's ground | From |
| --- | --- | --- |
| Tower, rear part, roof and parapet | 39.0 m (10 storeys: lobby 5.4 m, nine of 3.6 m) | storeys counted (pano 68), "十楼" in a web article; pano 85 +16.5° at 128 m, 35.7 m foot to top; pano 59 about 37 m |
| Tower, front part under the band | a plane from 36 m (B0) to 24 m (B1) and 18 m (A5) | pano 85: band at the B0 top, +11° at the prow, +7.6° at A5 |
| The band | 4.5 m deep, 0.6 m proud | pano 85 and 59 |
| Fan-roofed hall | eaves 4.5 m on A1-A2; top 6 m at the west end to 14 m by the tower | pano 85: +2.5° to +6.4° at 125 to 147 m |
| Wedge | a plane from 8 m by the tower to 27 m on the line A9-A13 | pano 59: +11° near A8 to +34° at A9 |
| Cube (east end) | 27 m flat; its east glass up to 21 m | pano 45 (+37° at about 28 m), 58, 85, 63 |
| Block behind (north) | 10 m | pano 58 (a low dark block about 9 m); otherwise unseen |
| `FOOT` | -4.0 m | `pack.py ground` at the door (1.0, 33.5): -3.0 to +1.3 m under the outlines |

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| tower | `parts/tower.js` | the glass tower: front part under the sloping dark band, rear part full height, silver grid, the lobby set back behind six piers on A4-A5, roof plant | pano 85, 68, 59 |
| hall | `parts/hall.js` | the hall west of the tower: the great sloping roof to low eaves on A1-A2 with pale ribs fanned from the corner by the tower, the glazed band under the eaves, plain north-west face | pano 85, 68; north-west face by rule |
| east | `parts/east.js` | the dark grey wedge with its roof falling to the tower, the glazed ground storey set back under its south face, the cube's framed glass east face, slit windows | pano 59, 45, 58, 85, 63 |
| back | `parts/back.js` | the block behind on the north, plain, slits by rule | unseen (pano 58 only glimpses it) |
| (shapes) | `parts/faces.js` | faces with sloping tops, roofs cut where they bend, curtain walls, walls with set-back windows | |
