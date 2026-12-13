# Engineering contract (read before writing code)

Former Residence of Pearl S. Buck (赛珍珠故居), Gulou campus (`WAY-156050920` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16989.2 east, -6928.3 north of the campus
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

## The references
No Street View panorama stands within 250 m. The model is drawn from Wikimedia Commons photographs, kept outside
the repository and named by their number in the reference pack: 5, 6, 131 (the entrance front and its porch,
nearly square on), 3, 4 and 103 (the entrance front from its south end, and round the corner the south end), 7
(the south wing and the west front from the south-west), 105 (the west front, 2011). 103 and 105 were taken in
January 2011, before the restoration of 2012, when the walls were rendered cream: they are used for the form only.

**Which way the front faces: east.** In 103 and 4 the entrance front's left-hand corner turns into a short wall
with one window, then an inner corner, then a wall facing the same way as the entrance front with a door in it,
then an outer corner and a wall with two windows facing the camera. Only the outline's south end has that shape
(A6 the corner, A5-A6 the short wall, A4-A5 the wing's east side, A3-A4 the wing's front), and only with the
entrance on the long east side does the south end lie to its left. 7 agrees.

## Heights (all estimated; parts/common.js)
| what | metres over the ground at the door | read from |
| --- | --- | --- |
| the ground floor (the porch's floor, the door's sill) | 1.25 | 5, 6: eight steps; 5: 115 px of stone base at about 95 px a metre |
| the top of the stone base | 1.2 | 5, 7 |
| the band between the storeys | 5.15 (3.9 over the floor) | 5: 370 px over the sill |
| the eaves | 8.3 (7.05 over the floor) | 5: 670 px over the sill |
| the ground floor's windows | 2.05 to 4.05 | 5 |
| the upper floor's windows | 5.95 to 7.65 | 4, 5, 7 |
| the ridge | about 11.3 (a 24 degree hipped roof over 11.65 m) | 7, by eye |
| the porch's column caps; the balcony's floor | 4.6; 5.3 | 5, 6, 131 |
| the tall chimney's top | about 12.5 | 7, by eye |

The scale of 5: the entrance's door with its two side lights, about 200 px wide, taken as 2.1 m (131: the middle
leaf about 1.05 m wide, as high as the whole door is wide). Two storeys of 3.9 m and 3.15 m to the eaves.

## What is drawn, and from what
| part | file | what | source |
| --- | --- | --- | --- |
| walls | `parts/walls.js` | grey-blue brick walls along the outline, cut round the openings; the stone base with its vents; the band between the storeys; brick arches over and sills under the windows | 5, 6, 7, 4 |
| openings | `parts/openings.js` | casements with transoms in dark red frames (three lights in the wing's wide ones); closed red louvred shutters; the entrance's door with side lights; the small doors; the vents' louvres | 5, 6, 7, 131, 4 |
| roofs | `parts/roofs.js` | the low hipped metal roof and the wing's roof running into it; soffits, gutters, downpipes; the canted dormer over the porch; two box dormers on the west slope; three chimneys | 7, 5, 6, 105 (the west dormers: 2011 only) |
| entrance | `parts/entrance.js` | the porch: stone base and floor, eight steps between cheek walls, four round brick columns, the beam, the balcony and its balustrade; the landings and steps of the wing's east door and the west front's door | 5, 6, 131, 4, 103, 105 |
| — | — | the north wall's windows | none: by the west front's rule |

The porch, its steps and the small doors' steps stand outside OpenStreetMap's outline (parts of the walls).
