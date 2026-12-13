# Engineering contract (read before writing code)

Physics Building (物理楼), Gulou campus (`WAY-88779167` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -16862.2 east, -7013.2 north of the campus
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
The one reference is Commons 192 (2012, the entrance on the east side, close and looking up). Storeys are
counted in it and given a usual laboratory and teaching storey; proportions are read by scale.

| what | metres over the door's ground | read from |
| --- | --- | --- |
| ground floor and porch floor (`FLOOR0`) | 0.45 | 192: three steps, 0.15 m each |
| storey (`STOREY`) | 3.9 | usual for the kind; 192 gives five rows |
| porch slab (`SLAB`) | 7.8 to 8.5 | 192: over the columns' two storeys |
| porch beams (`BEAM`) | 6.4 to 7.81 | 192: about a fifth of the columns' height |
| window rows (`ROWS`) | sill 0.95, head 3.05 over each floor | 192: a little over half the storey |
| walls' top (`TOP`) | 19.95 | five storeys |
| eave (`EAVE`) | 19.95 to 20.35, 0.75 m out | 192: its soffit seen along the front |
| roof (`ROOF`) | 20.2 to 20.42 | not seen |
| `FOOT` | -3.3 | pack.py ground (the door is an anchor: config) |

## What is drawn, and from what

| part | file | what | source |
| --- | --- | --- | --- |
| plan, rhythm | `parts/common.js` | the outline, heights, the bays, the entrance's place | OSM; 192; OSM's footpath to the east side |
| walls | `parts/walls.js` | grey base, broad piers, recessed strips with panels, sill bands, mullion strips | 192 (east side by the porch); every other side by the same rule |
| windows | `parts/windows.js` | pale steel frames, three lights and a transom, a pair a strip; wide ones over the entrance | 192; by rule elsewhere |
| porch | `parts/porch.js` | floor and three steps, four columns, beams, slab with blocks over the columns, the recessed glazed entrance | 192 (the fourth column by symmetry) |
| roof | `parts/roof.js` | flat eave all round, flat grey roof | 192 (eave from below); the roof unseen |

Which side is the entrance: the east side, A6 to A7. OpenStreetMap's footpath from the east ends on that wall
41.8 m from its south corner; 192's long run of front to the left of the porch is that wall's south part; its
bright sky near sunset lies over the far end, to the west.
