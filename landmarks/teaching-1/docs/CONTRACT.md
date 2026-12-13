# Engineering contract (read before writing code)

Teaching Building 1 (公共教学楼一区), Xianlin campus (`RELATION-2531860`, `WAY-189263726` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 131.9 east, -662.9 north of the campus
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

## Heights (metres above the ground at the door; all estimated, see `parts/common.js`)
| What | Height | Read from |
| --- | --- | --- |
| A, the pale base (two storeys) | 0 to 7.9 | panorama 2, 30 m from the west face: the brick box's foot at +14.7° |
| A, the court's deck | 4.45 | one storey up; the level of the bridge panorama 4 stands on |
| A, the three rows of recesses | feet 9.4, 13.85, 18.3; 3.45 tall | panorama 2: feet 9.2, 14.1, 18.2 |
| A, the parapet | 24.8 | panorama 2 (24.5), 26 (25.0), 42 (24.8); panorama 24 reads 20.6, but its place is uncertain |
| A, the roof behind it | 22.25 | a storey over the top floor; not seen |
| B, the low wing's parapet | 11.2 | panorama 35, about 55 m away |
| B, the east bar's parapet; the hall's wall over it | 10.0; 13.0 | panorama 4 (10.2 to 10.7; 11.9 to 13.9) |
| B, the tower; its glass box | 21.0; 5.0 to 15.8 | panorama 35: +26°, +5.5° and +21° at about 40 m (its width on the plan gives the distance) |

The model's walls go down to `FOOT` = -3.5 (`pack.py ground`: the map's ground under the outlines is 2.7 m below the
door's to 0.5 m above it).

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| `base` | `parts/base.js` | A's two pale storeys on its four outer faces, narrow windows at an even pitch; the open corners' inner walls; the porches in the west and east faces; the bridge's way in through the north face | panoramas 2, 4, 11, 24 |
| `undercroft` | `parts/base.js` | the piers and ceilings of the three open corners; the portal's walls and ceiling, the stair up to the deck, the galleries across the portal's end | panorama 11 |
| `box` | `parts/box.js`, `parts/faces.js` | the brick box's four outer faces and the south wing's court face: recesses in 4.2 m bays, lined in red tile under their windows; the blank brick that carries the names | panoramas 2, 4, 11, 24, 42, 67 |
| `roof` | `parts/box.js` | A's flat roof behind the parapets | not seen: drawn plainly |
| `galleries` | `parts/court.js` | the open galleries of the north, west and east wings; the south wing's open storey at the deck | panorama 67 |
| `deck` | `parts/court.js` | the L-shaped deck, its parapets, the short bridge to the north gallery, the sunk court and the wings' ground storey on it | panorama 67 (its parapets' lines) |
| `hall` | `parts/hall.js` | B: the low wing, the east bar with the hall's wall set back over it, the tower and its glass box | panoramas 4, 35 |

The plan is coarse in one place: B's outline is drawn as given, and the tower's south face is put where the
outline's west wall turns (B6). Not drawn, because they stand outside both outlines: the bridge from Teaching
Building 2 to A's north face at the deck (panorama 4 stands on it), and the stair and terrace north of B's low wing
(panorama 35).
