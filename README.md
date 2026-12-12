# NJU World Model (demo)

An **unofficial**, student-made 3D map of the buildings of Nanjing University's Xianlin, Gulou and
Pukou campuses, drawn from OpenStreetMap. 南京大学仙林、鼓楼、浦口校区的非官方三维地图（学生项目，演示版）。

**Live site: https://whrcn.github.io/demo_school_map/** (the map itself: https://whrcn.github.io/demo_school_map/nju/)

> [!NOTE]
> This is an unofficial project. It is not affiliated with, endorsed by or maintained by Nanjing
> University, and it uses no logo or brand colour of the University: the name, the palette and the
> favicon are the project's own.

![The Xianlin campus on the map](docs/nju-xianlin.jpg)

## What it is

A port of [Campus World Model](https://github.com/pengqianhan/campus-world-model) by pengqianhan, the
open-source project of unofficial 3D campus maps of New Zealand's universities, to one school outside
New Zealand. The code is theirs, used under the MIT licence (`LICENSE`, `NOTICE`); the school's
descriptor, data and words (`src/schools/nju/`, `scripts/schools/nju/`, `public/data/nju/`) are this
port's.
Campus World Model's README says where it comes from in turn: "This project was inspired by the
[Tsinghua World Model](https://tsinghua-world-model.pages.dev/?campus=1&classMode=live), an
independent student project that lets you walk through Tsinghua University's campus and find
courses and classrooms in it."

It is a demo of work in progress. The port is not finished: most of the repository, its
documentation (`docs/`, `CHANGELOG.md`, `CONTRIBUTING.md`) and the lower part of `PROGRESS.md` still
describe the original site and its schools. `PROGRESS.md` begins with the state of the port.

## What the map shows

- 174 named buildings inside the grounds OpenStreetMap maps for the three campuses (Xianlin 86,
  Gulou 78, Pukou 10), each one block on its outline, on the real ground, with the surrounding
  streets, buildings, water and trees. Building names are OpenStreetMap's, in Chinese.
- Search by building name, a clock with the sun where it stands over Nanjing, and a walker.

## What it does not show

- **No floors and no rooms.** No floor plans of the University's buildings were found in any source
  anyone can open.
- **No class times yet.** The University publishes each semester's timetable as PDF files; this map
  has not read them in. Nothing is made up to fill the gap.
- **Heights are not surveyed.** They come from OpenStreetMap's tags or from a default, and the
  building card says which. Windows and roofs are drawn by rule.
- Student halls, staff housing, guest houses and childcare centres stay unnamed among the
  surroundings. The Suzhou campus is not modelled.

The site's front page gives the full list of limits under About.

## Sources and licences

| Source | Used for | Terms |
| --- | --- | --- |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Buildings, streets, paths, parks, water, trees | © OpenStreetMap contributors, Open Database License 1.0 |
| NASA SRTM and GMTED2010, via the [AWS Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) | The height of the ground | Courtesy of the U.S. Geological Survey, public domain; tiles by Mapzen/Tilezen |

Every snapshot is logged with its address, date and hash in `data/sources.json`.

## Run it

```sh
npm ci
SCHOOL=nju npx vite --port 5180      # http://localhost:5180/nju/
npm run typecheck && npm test
```

Every push to `main` is built and published by `.github/workflows/deploy.yml`.

## Licence

Code: MIT, © pengqianhan and contributors (`LICENSE`). Map data: see the table above.
