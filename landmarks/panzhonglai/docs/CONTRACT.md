# Engineering contract (read before writing code)

Pan Zhonglai Building (潘忠来楼), Xianlin campus (`RELATION-2531870` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres 344 east, -734.8 north of the campus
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
- **Door** (-65.1, 10.3): the foot of the main entrance's steps, mid west front. `FOOT` = -2.5 (`pack.py ground`: the
  map's ground under the outline is -1.6 to +1.3 m against the door's).
- **Ground floor** 0.9 m over the forecourt (about six steps, panorama 30).
- **Five storeys of 3.8 m** (rows of windows counted in panoramas 30, 42, 57, 24); the roof's slab at 19.9 m.
- **Parapet top** 20.8 m: panorama 42 reads +21.5° about 46 m off (19.8 m), panorama 57 +13.5° about 75 m off
  (19.5 m), panorama 24 +15.5° about 69 m off (20.7 m, its ground 1 m higher).
- **Canopy**: underside 7.3 m, top 9.3 m, slab to 9.65 m, 5 m proud of the wall (panorama 30's angles at about 20 m).
- **Plant room** on the roof, about 3 m over it, near the north-west corner (panorama 24, roughly).

The panoramas' headings were fitted: panorama 30's striped path to the entrance and panorama 57's path run square to
the west front if the recorded headings are about 9° too far clockwise; panorama 24's view along the road on the
north side agrees (8 to 11°).

## What is drawn, and from what

| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the dark glass behind every opening, 0.75 m behind the outline (courts too) | the outline; panorama 30 (depth of the recesses) |
| roof | `parts/body.js` | flat grey roof slab; a plain plant room near the north-west corner | no reference (roof); panorama 24 (plant room, roughly) |
| faces | `parts/faces.js` | every wall by one rule: grey frame of piers and floor bands, in each bay a narrow window, a red panel, a wide window with a white perforated screen; coping | panorama 30 close view (west front), 42, 57, 24 (north face); south, east and court walls by rule |
| entrance | `parts/entrance.js` | granite canopy over the middle five bays of the west front, two square piers, two-storey glass wall, landing and steps | panoramas 30, 42, 24 |

## Where the outline and the photographs disagree
Panoramas 30 and 42 (independently) see the west front's 5-storey frame end with a plain corner pier about 16 m south
of the outline's north-west corner (near x -61, z -11), with nothing of full height north of it; panorama 24 sees a
tall corner, the name 潘忠来楼 written down its west-facing corner pier, near the outline's north-west corner
(x -64, z -26). The outline is kept as it is; the north-west part (x -64 to -45, z -26 to -11) may be set back or
lower than drawn. Confidence that the outline is wrong there: low to moderate.
