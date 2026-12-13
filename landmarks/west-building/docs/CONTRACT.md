# Engineering contract (read before writing code)

West Building (西大楼), Gulou campus (`WAY-88778613` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16780.4 east, -6776.4 north of the campus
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

## Heights (all estimated; `parts/common.js` gives each with what it was read from)
y = 0 is the ground at the foot of the white porch in the middle of the east front: the config's `door`,
(11.1, -1.5), map (-16769.3, -6774.9).

Panorama 91 is the one reference that gives heights. Its recorded place, (64.6, -34.1), is about 17 m off: fitted
to six bearings (the north-east wall corner, the porch, the two lower ridges' ornaments, the high roof's two
ornaments) it stood at about (52, -7) on the lawn, 42 m from the east front, its heading 2.8 degrees off (rms of
the fit 0.3 degrees). Its pitch is about 3.7 degrees off: the porch's foot reads 1.5 degrees up where level ground
would give 2.2 degrees down. Each height is 1.6 + distance x tan(elevation - 3.7 degrees). The four readings of the
lower ridges, at four places along them and 54 to 56 m off, agree within 0.2 m, which supports the fit.

| What | y (m) | From |
| --- | --- | --- |
| Foot of the walls (`FOOT`) | -1.5 | `pack.py ground` at the door (28.4 m): the corners are -0.2, -0.5, -0.3, +0.6 m against it |
| Stone plinth's top | 0.9 | assumed (Commons 252 shows a pale base; hedges hide it elsewhere) |
| Window rows: sill, head | 2.05 to 4.55; 5.85 to 8.25 | panorama 91, by scale from the eave above the porch's foot; two storeys over a basement (zh.wikipedia) |
| Porch: lintel top, its small roof's top | 4.6; 5.5 | panorama 91 |
| Door's top | 3.7 | panorama 91 |
| Wall top, eave's edge | 9.05, 9.2 | panorama 91: 1.6 + 41.2 x tan 10.4 deg = 9.2 m |
| The two lower ridges | 17.5 | panorama 91: 17.4, 17.5, 17.6, 17.6 m at four places |
| The high roof's ridge | 20.0 | panorama 91: 1.6 + 52.5 x tan 19.3 deg = 20.0 m |
| Ridge ornaments | 1.5 above the ridges | panorama 91 |

The heights fit the building's kind: a storey of about 3.6 m, the ground floor about 1.2 m up over the basement.
Panorama 50 shows sky only; panorama 1 (149 m off) shows silhouettes only: neither was used.

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| walls | `parts/walls.js` (places in `parts/layout.js`) | grey brick round the outline from a stone plinth to the eave; windows 1.0 m wide in a pair, three threes and one alone from each end of the east front to the porch, wide piers between the groups; pale stone: a band under and one over the ground windows, a sill under each upper window, a block at the head of each wide pier and across the corner piers, a band at the wall's top, two rows of small blocks under the eave; glass behind every opening | panorama 91 (east front), Commons 252 (a corner: stone, blocks, end wall); the west face by the east front's rule |
| windows | `parts/windows.js` | dark red frames set back in the wall: two lights, a meeting rail a little above the middle, one bar across each sash | Commons 252, panorama 91 |
| roof | `parts/roof.js` | dark grey tiles with rows of round tiles, one eave all round: a lower roof over each wing with a 歇山 end (a hip, then an upright red gable); a higher roof over the door between two upright brick gables, its east slope one surface with the wings' up to their ridges | panorama 91, Commons 254, 252; the west slopes, the overhang and the slopes' hollow (as 东大楼's) estimated |
| ridges | `parts/ridges.js` | dark ridge bands, an ornament at each free ridge end (plain blocks), tile bands down the hips and the gables' edges, a band along each red gable's foot, the hips' tips turned up past the eave's corners | panorama 91, Commons 252, 254; the ornaments' form simplified |
| entrance | `parts/entrance.js` | the white stone porch on the middle of the east front: two piers on plinths, the lintel, white reveals and a white wall over the door, a tall dark red double door with panels, the small hipped roof of tiles, the landing and one step | panorama 91, Commons 254 |

Ivy and trees hide much of the walls in every photograph: they are not drawn; the wall under them is. Not drawn:
the plaques on the porch's piers, air conditioners, lamps, pipes, a chimney on the south wing's roof (Commons 256:
its place is not known well enough), basement windows (none is seen), the carving of the ridge ornaments, the
round tiles' ends along the eaves, the rafters.

The outline: OpenStreetMap's rectangle agrees with what the photographs show of the east front and the north end.
The south end is hidden by a tree in panorama 91, and the west side is seen in no reference.
