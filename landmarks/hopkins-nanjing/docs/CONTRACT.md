# Engineering contract (read before writing code)

Hopkins-Nanjing Center (中美文化交流中心), Gulou campus (`WAY-156050889` on the campus map), Nanjing University, drawn in three.js from code alone. Zero-build ES
modules, three.js through the import map of the shared viewer, `../pipeline/viewer/index.html`. No external 3D
models or image textures: every mesh and texture is generated in code. Photographs are **references only**;
nothing is traced or sampled from them into the model, and none is in the repository.

**It is not measured.** Nanjing has no LiDAR that anyone can open. The plan is OpenStreetMap's outline; every
height is estimated from photographs. The building's card and About say so wherever it is shown.

## Frame and sizes
- The model's frame is the campus map's, moved to the building's centre (map metres -17273.7 east, -6563.2 north of the campus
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
No Street View photo sphere stands within 250 m. Three Wikimedia Commons photographs, kept outside the repository:
- **93** (Haha169, "HNC Campus"): from high up about 90 m south-east of the tower, looking north-west over it to the
  corner of Shanghai Road and Beijing West Road. It shows the new building's east and south faces and its roofs,
  and the old buildings' roofs and some of their walls from afar.
- **50** (Kantgrad, "Hopkins-Nanjing"): from the courtyard, looking east up the tower's west face.
- **86** (Haha169, "Hopkins-Nanjing Center West Gate"): the old west gate on Shanghai Road and the sign on the wall
  beside it. The gate stands outside the outline: it is not drawn.
Which way the faces look is fixed by 93: Beijing West Road runs past the glass corner, the gate seen in 86 stands
on the road at the far left, and the architect's page names "the glass corner facing Beijing Road". The entrance
faces east, onto the campus drive.

A pinhole camera was fitted to fourteen points of the new building read on 93 (`tools/fit93.py` in the reference
pack): the outline's south side (A8 to A9, 44.0 m) and north side give the scale, and the fit leaves 7.5 px between
the points read and where they fall. It gives the new building's plan and heights; the old buildings' places
were read back through the same camera at heights guessed from their storeys.

## Heights (all estimated; metres above the ground at the door)
| What | Height | From |
| --- | --- | --- |
| Tower, roof / parapet | 43.95 / 45.0 | ten storeys (93, 50; "ten-story", perkinseastman.com); fit 93: parapet 44.9 |
| Tower storeys | 4.8, then 4.35 | the fit's height over ten storeys |
| Glass corner, top | 49.2 | fit 93 |
| South range, east front's stone wall and glass screen, link block: parapet | 21.5 | five storeys (93, 50); fit 93: 21.5 |
| Roof boxes | 3.4 (glass box), 5.6 (plant box) | by eye on 93 against the tower's storeys |
| Low block with the curved wall | 7.6 | by scale on 50 against the atrium's four storeys |
| Old north range | 18.4, penthouse 21.8 | five storeys of 3.4 m (50, 93) |
| Old north-west block, south range, south-west wing | 10.4 to 10.6 | three storeys (93; the south range's place on 93 fits the outline at this height) |
| Old low west range | 7.6 | two storeys (93) |

## What is drawn, and from what
| Part | File | What | Source |
| --- | --- | --- | --- |
| tower | `parts/tower.js` | the red tower: rows of windows between pale piers (storeys 6 to 10, west and east), the single windows, the louvres, the south face's strip of glass, the parapet, the roof | 93 (east, south), 50 (west); the north face's red strip by rule |
| top | `parts/top.js` | the glass corner on Beijing West Road; the glass box and the plant box on the roof | 93, 50 |
| south | `parts/south.js` | the stone block and the wing with the roof terrace: pale stone and glass, the red deck | 93 (south faces, roofs), 50 (the wing's north face); the wing's west end by rule |
| front | `parts/front.js` | the east front: the stone wall (the name in gold is not drawn), the glass screen, the canopy, a step | 93 |
| court | `parts/court.js` | the atrium's glass, the low block with the curved red wall, the link block | 50, 93; the link's north face by rule |
| old | `parts/old.js` | the old buildings: walls with windows by rule, slopes of green tiles, dark roofs, bay windows, the arcade | 93 from afar, 50 (the north range's bays), 86 (the green tiles); faces by rule |

The outline is coarse: it holds the whole compound, the courtyard (with its pond) inside it. The courtyard is left
open. 93 puts the low west range's roof out to about a -51, beyond the outline's west side (a -38.7): only its
part inside the outline is drawn.
