# Engineering contract (read before writing code)

Basic Laboratory Building (基础实验楼), Xianlin campus (`WAY-99814403`, `WAY-99814407`, `WAY-608727876`, `WAY-608727877`, `WAY-608727878`, `WAY-608727879`, `WAY-608727880`, `WAY-608727881` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -31.9 east, -783.7 north of the campus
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

## The heights (all estimated; `parts/common.js` holds each with its source)
| What | Height above the door's ground | Read from |
| --- | --- | --- |
| Storey | 4.2 m | Panorama 46, 25 m from the south wing's east end: rows at +5, +15, +23, +31, +37 degrees, 4.1 to 4.4 m apart; panorama 26, 29 m from the north-east corner: rows 4.2 m apart |
| Wings: five storeys, roof | 21.0 m | Storeys counted in panoramas 46, 26, 47, 25 |
| Parapet's top | 22.0 m | Panorama 26: the north-east corner's top at +36 degrees or more, 28.9 m off (22.6 m); the north face 32.8 m off at +28 to +30 degrees (19 to 20.5 m); panorama 81: the north-west corner over +31 degrees at 32.9 m (21.4 m) |
| East building's recessed base | 8.4 m (two storeys) | Panorama 26: the soffit at +12.5 degrees, 28.9 m off (8 m); panorama 77: the band over the base at 8 m, 22 m off |
| Decks G and H | 4.2 m | Panorama 47: the garden about one storey under the deck; panorama 46: the wide stair under bridge D climbs about 4 m |
| Bridges D and E | walkways at 8.4, 12.6, 16.8 m, roof at 21 m | Panorama 46, 26 m from D: the lowest slab's soffit at +15 degrees (8.6 m) |
| Entrance halls | glass to 8.3 m, band to 9.8 m, glazed row to 12.6 m, top 13.0 m | Panorama 34, about 20 m from the west hall: the band's foot at +20 degrees, the row's top at +31 degrees; panorama 46 for hall F |
| `FOOT` | -3.5 m | `pack.py ground` at the door: 2.7 m below to 2.2 m above under the outlines |

The plan is coarse in one way: the outlines name every part 基础实验楼 with the same 18 m; the photographs show
that G and H are decks one storey high, D and E open bridges, F a low hall and C a full wing with a portal. All are
drawn inside their outlines.

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| wings | `parts/wings.js` | The north wing (A west of x 10), the east building (A east of x 10) with its base set back behind piers on the north and east, the south wing and its west block (B), wing C with its two-storey portal: dark cores, flat roofs behind the parapets, the north wing's deck storey open on piers, the south wing's street storey open over the garden, in the passage under the name and at the east end | Panoramas 47, 25 (the court), 46 (east end, bridge D), 34 (gap, C, west hall), 26 and 77 (the east building), 81 (the west face) |
| faces | `parts/facade.js` | The court's rule (bands, wide windows over red panels, slit windows, pale frames) in dark brick; the outer rule (single deep windows in bays of 4.2 m) in pale warm tile | Panoramas 47, 25, 46, 34 (court rule); 26, 77, 81 (outer rule) |
| halls | `parts/halls.js` | The two low entrance halls: two storeys of glass behind square piers, a deep band, a glazed row, a roof terrace behind a glass railing | Panorama 46 (hall F), panorama 34 (the west hall) |
| decks | `parts/decks.js` | Decks G and H, paved, brick parapets, the stair up to G by bridge E and the wide stair under bridge D | Panoramas 47, 25 (G), 46 (the stair to H), 34 (the stair by E) |
| bridges | `parts/bridges.js` | Bridges D and E: three walkways and a roof on two pairs of brick piers, glass railings | Panorama 46 (D), panoramas 34, 47 (E) |
