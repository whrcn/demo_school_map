# Engineering contract (read before writing code)

East Building (东大楼), Gulou campus (`WAY-88778615` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16678.4 east, -6764.3 north of the campus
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

## The outline
OpenStreetMap's outline `WAY-88778615` has eight points: a long west front of 53.0 m, turned about 7 degrees
east of north, and behind it three blocks in a row: a north wing 17.2 m deep, a middle block 25.2 m deep that
stands out at the back, a south wing 19.1 m deep. The walls are drawn on it. The photographs show the middle,
higher roof over the door, about 1.9 m south of the outline's middle block: the roof follows the photographs and
the walls the outline. At the back a small plain roof covers the part of the middle block north of the high roof,
and the high roof stands out over the block's south wall. No reference shows the back, so this is estimated.

## Heights (all estimated; `parts/common.js` gives each with what it was read from)
y = 0 is the ground at the foot of the white porch in the middle of the west front: the config's `door`,
(-10.4, 0.98), map (-16688.8, -6765.3).

| What | y (m) | From |
| --- | --- | --- |
| Foot of the walls (`FOOT`) | -3.5 | `pack.py ground` at the door (29.9 m): the corners are +0.6, -0.5, -1.7, -1.2, -1.9, -2.8, -1.6, -2.1 m against it |
| Window rows: sill, head | 1.6 to 3.85; 5.57 to 7.73; 9.43 to 11.63 | Commons 168 (frontal), its scale from the 53 m wall; three storeys of about 3.9 m |
| Porch: lintel top, its roof's top | 5.05; 5.7 | Commons 168 (and its close crop of the door) |
| Wall top, eave's edge | 12.06, 12.2 | Commons 168: 12.3 m; panorama 91: 1.6 + 45 x tan 13.3 deg = 12.2 m |
| The two lower ridges | 18.6 | Commons 168: 18.3 to 18.7; Commons 101: 18.6 to 19.2; panorama 91: 17.9 to 18.8 |
| The middle roof's ridge | 23.6 | Commons 168: 23.6 to 24.6; Commons 101: 23.6 to 24.7; panorama 91: 22.5 to 23.3 |
| Ridge ornaments | 1.6 above the ridges | Commons 168: about 1.7 m tall and as wide |

Panorama 91's recorded place, (-37.4, -22.0), is about 20 m off: its picture shows the door nearly on its axis
across the lawn, about 45 to 46 m away, and its distances are those fitted to that. Panorama 50 shows sky and
trees only. Panorama 1, from the east, shows the building only in silhouette behind trees and a tall block, and
its recorded ground lies 8 m below the door's: it was not used.

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| walls | `parts/walls.js` (places in `parts/layout.js`) | grey brick round the outline from `FOOT` to the eave; pale stone bands under and over the ground-floor windows, stone lintels over the ground and middle windows, sills under all, small stone blocks near the wall's top between the windows; glass behind every opening | Commons 168 and its crop of the door, Commons 101, panorama 91 (west front); the other walls by the west front's rule |
| windows | `parts/windows.js` | dark red frames set back in the wall: wide windows of three lights, narrow ones of two, a bar across a third down | Commons 168, 101 |
| roof | `parts/roof.js` | dark grey tiles with rows of round tiles: a lower roof over each wing, hipped at its outer end; a higher roof over the door between two upright brick gables, its west slope one surface with the wings'; a small roof at the back over the rest of the middle block | Commons 168, 101, panorama 91; the back and the eaves' overhang estimated |
| ridges | `parts/ridges.js` | dark ridge bands, an ornament at each free ridge end (plain blocks with an outward tail), tile bands down the hips and the high roof's edges | Commons 168, 101; the ornaments' form simplified |
| entrance | `parts/entrance.js` | the white stone porch: two broad piers on plinths, the lintel, the white reveals, the tall dark red double door with glass in its leaves and a solid panel over them, the small tiled roof with a pale ridge, the landing and one step | Commons 168 (crop of the door), 101 |

Ivy and trees hide parts of the walls in every photograph: they are not drawn; the wall under them is. Not drawn:
the plaque on the porch's north pier, air conditioners, lamps, pipes, the carving of the ridge ornaments, the
round tiles' ends along the eaves, the rafters (not seen in any reference).
