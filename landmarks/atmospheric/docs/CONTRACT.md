# Engineering contract (read before writing code)

School of Atmospheric Sciences (大气科学学院), Xianlin campus (`RELATION-2534125`, `RELATION-9602133`, `RELATION-9602134`, `WAY-608727907` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -319.6 east, 38.7 north of the campus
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

## The building as drawn
Four outlines of OpenStreetMap: three square courtyard blocks about 35 m a side (A on the north-west, B on the
south-west, C on the south-east), each round a court about 18 m a side, and a low L-shaped wing D on the
north-east. They stand round the entrance block (`WAY-188126258`, a neighbour on the map, not drawn here), which
joins them. The outlines seem right where the photographs see them. Each courtyard block is an upside-down
ziggurat: a base of two storeys behind tall square piers, then three storeys that each stand out 1.1 m further
than the one under it, the top one at the outline (taken as the roof's edge, as an aerial photograph sees it),
then a dark attic band set back 1.0 m. The courts' walls are drawn straight up. C is seen by no photograph.

## Heights (all estimated, metres above the ground at the door)
| What | Height | Read from |
| --- | --- | --- |
| the base's two storeys, piers to the soffit | 0 to 9.0 | storeys counted (panoramas 76, 66); a ground storey of 4.5 m; the base reads about twice an upper storey (panorama 66) |
| the upper storeys' floors | 9.0, 13.0, 17.0 | three storeys of 4.0 m (panoramas 66, 69, 38); panorama 38 reads a storey as 3.6 to 3.9 m at 73 to 78 m |
| the top storey's fascia | 20.6 to 21.0 | panorama 38: +14.2° at 73 to 78 m (20.1 to 21.3); panorama 69: +23.5° at 52 m (24.4 over its own ground, which stands lower than B's foot) |
| the attic band's top | 24.6 | panorama 38: +16.2° (22.9 to 24.3); panorama 69: +25.4° (26.5 over its own ground); the band reads close to a storey tall in both |
| the low tiled block at A's south corner | 4.4 | about one storey (panorama 76, close by) |
| the wing D's parapet | 15.2 | panorama 66, its place fitted to A's two north corners and D's east end (16 m from where it is recorded, heading 17° off): +15.6° at 48.6 m |
| the wing D's floors and roof | 0, 4.4, 8.8; roof 14.6 | three storeys; window heads about 3 m under the parapet's top (panorama 66) |

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| `body` | `parts/body.js` | the courtyard blocks' solids: the base's window wall, each upper storey's slab, spandrel and window wall, stepping out storey by storey; the top storey's fascia | the outlines; panoramas 76, 66, 69, 38 |
| `roof` | `parts/body.js` | the dark attic band set back over the fascia, the flat roof inside it | panoramas 38, 69 (the band); the roof is not seen |
| `faces` | `parts/faces.js` | the outer faces: windows between short fins, a dark rail panel at each window's foot, a plain panel at one corner and a short plain end at the other; the base's square piers on the fins' rhythm, two rows of windows between them | panoramas 76 (close: piers, fins, slabs, panels), 69 (B's west face), 38 (A's south-west face), 66 (A's north faces) |
| `court` | `parts/court.js` | the courts' walls: plain, a window a bay in each storey, a band at each upper floor | not seen: by the outer faces' rule |
| `corner` | `parts/corner.js` | the low tiled block at A's south corner with its metal coping | panorama 76 |
| `wing` | `parts/wing.js` | the wing D: dark grey brick, three storeys of narrow windows, a parapet, a railing on the roof | panorama 66 (north face); the other faces by its rule |
