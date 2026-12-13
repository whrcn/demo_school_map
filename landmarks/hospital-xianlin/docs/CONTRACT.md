# Engineering contract (read before writing code)

University Hospital (南京大学医院), Xianlin campus (`RELATION-8455051` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -488.4 east, -201.6 north of the campus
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

## Heights (all estimated; metres over the forecourt at the door, the foot of the entrance steps)
| What | Height | Read from |
| --- | --- | --- |
| Walls' foot (`FOOT`) | -4.5 | `pack.py ground`: the map's ground under the outline 3.6 m below the door's at the west corner |
| Ground floor, platform (`FLOOR`) | 0.6 | four steps (panorama 92), about 0.6 m in panorama 41 |
| Ground storey's windows | 1.0 to 4.0 | panorama 41, narrow cut, square in front of the entrance |
| Upper storey's windows | 5.0 to 8.1 | the same |
| Canopy fascia | 3.95 to 4.65 | the same |
| Roof slab (not seen) | 9.2 | under the parapet |
| Coping, main block | 9.45 to 10.1 | panorama 41: proportions scaled to two storeys; agrees with the map's 10 m block |
| West wing: upper windows, coping | 5.3 to 7.5; 8.8 to 9.3 | panorama 41 cut at bearing 318: the coping steps down about 0.8 m |

Panorama 41's recorded place is 25 m from the front; at that distance its angles give a building about 7 m tall,
too low for two storeys of a clinic. The storey count is trusted: the distance is taken as about 37 m, which also
fits the size of its bays. Panorama 92's recorded place is off too: fitting its bearings to the front's west corner
and the entrance puts it some 8 m from the wall, not 16. Neither panorama is 40 m or more off and clear of trees, so
no height is checked by a second angle.

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| body | `parts/body.js` | the dark glass behind every opening, 0.4 m behind the outline | the outline |
| roof | `parts/body.js` | two flat roofs, the west wing's 0.8 m lower | not seen: plain slabs |
| walls | `parts/walls.js` | every face: pale wall, openings on a 3.8 m rhythm with windows, dark panels, dark reveals and frames, coping | panoramas 41, 92 (south front); the other faces by the same rule |
| entrance | `parts/entrance.js` | canopy, fascia, columns, glass front, platform, steps, ramp and rail | panoramas 41, 92 |

The outline is a plain rectangle with two holes. The step in the roof that panorama 41 shows is drawn inside it along
the west court's west side (`C1`, `C0` in `parts/common.js`).
