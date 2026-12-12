# Landmark: Du Xia Library, drawn from code

Du Xia Library (杜厦图书馆) of Nanjing University, on the Xianlin campus: three grey stone blocks of five
storeys round a court shaped like a Y, joined by three glass links; on the south two wings of fine upright
fins curve toward a glass entrance box at the top of a broad flight of steps. It is drawn in three.js from
code alone. It is the first landmark of a school other than the University of Auckland, and the first with
no LiDAR: **its plan is OpenStreetMap's outline and every height is estimated from photographs** (within
about 2 m). The kit it is built with and the viewer are shared by every landmark:
[`../README.md`](../README.md).

- Look at it: `http://localhost:8765/landmarks/pipeline/viewer/index.html?landmark=duxia-library&view=orbit`
  with the repository root served on port 8765.
- Its pipeline does not run: `landmarks/pipeline/run.sh` measures with the LINZ LiDAR in NZTM, and Nanjing
  has neither. The model is compared with its references by eye, and `placement.json` is written by hand by
  the same rules.
- The rules: [`docs/CONTRACT.md`](docs/CONTRACT.md) and [`docs/ART_BIBLE.md`](docs/ART_BIBLE.md).

## In brief

Round 0 (December 2026) is the rough model: the three blocks to the map's outline, about 24 m to their
parapets; the stone faces with a pale band a storey and slit windows placed by rule; the fin walls on the
south and round the court; the west link over its passage, the entrance box in its white frame and the north
link; the grand steps, the terraces east of them and the court's floor. 41,336 triangles, 10 draw calls.

What it was compared with: Street View photo spheres of June 2018 (from the plaza on the south, the road on
the west, across the pond on the east, inside the court) and Wikimedia Commons photographs of the front, all
kept outside the repository. The north side is hidden by trees in every one: its faces and the north link
are drawn as the others. The panoramas' recorded positions turned out to be in GCJ-02 (about 540 m from
where they were taken, read as WGS-84) and were converted first; converted, they are a phone's positions,
so heights taken from them disagree by a few metres, and the numbers here are the middle of those.

It is not on the site yet (`"site": false`): the site's words for a landmark say "measured by LiDAR", which
is not true of this one, and need the school's own wording first.
