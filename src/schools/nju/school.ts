// Nanjing University's descriptor (docs/schools/DESIGN.md, section 5): data only. Nanjing University
// (南京大学) is in the Buildings form for now (DESIGN.md, section 2): the buildings of its Xianlin,
// Gulou and Pukou campuses come from OpenStreetMap, on the SRTM ground. Its class times and course
// list are published without a sign-in and are the next piece of the port (PROGRESS.md, "Data
// sources"); no floor plans or room outlines were found.
import type { SceneArea, School } from "../../shared/school.ts";
import en from "./locales/en.json";

/**
 * The Xianlin campus (仙林校区, 仙林大道163号), the main campus: the box of the grounds OpenStreetMap
 * maps for it, way/89910837 (32.1113781, 118.9457301 to 32.1281062, 118.9605563, read in the recon
 * of 2026-12-11), with about 150 m of margin. Its id is "central", the area the app loads first.
 */
const XIANLIN: SceneArea = { id: "central", bbox: [32.11, 118.9441, 32.1295, 118.9622], osm: "osm/context-nju-xianlin.json" };

/**
 * OpenStreetMap's `building` values for a building people live or stay in (its "Accommodation"
 * types). Floors where people live stay blank (AGENTS.md, "Places, not people"), so a home is never
 * one of the campus buildings: it stays in the surroundings with no name.
 */
export const HOMES: readonly string[] = ["apartments", "barracks", "bungalow", "cabin", "detached", "annexe", "dormitory", "farm", "ger",
  "hotel", "house", "houseboat", "residential", "semidetached_house", "static_caravan", "stilt_house", "terrace", "tree_house", "trullo"];

/**
 * A name that says people live or stay there, as OpenStreetMap names the campuses' halls and guest
 * houses: 宿舍 and 公寓 (学生宿舍10幢, 学生公寓18幢, 外教公寓), a numbered 舍 (南园3舍, 陶园1舍), a
 * numbered 幢 (南秀村1幢), 招待所 and 宾馆 (南大招待所, 南苑宾馆).
 */
const HOME_NAME = /宿舍|公寓|\d\s*舍|\d\s*幢|招待所|宾馆/;

/**
 * Matches nothing. Rooms are not read yet, so no room code is read: the School type asks for a
 * grammar, and this is the least the type and tests/schools.test.ts accept. The grammar of the
 * University's room codes (仙Ⅱ-306, 逸A-117, 新教-204) comes with the timetable.
 */
const NONE = /(?!)/;

const SURROUNDINGS =
  "The surroundings draw it as they draw any other building, unless it overlaps one of the campus buildings on the map or covers less than 12 square metres.";
const HOME = "A building people live or stay in. Floors where people live stay blank: it stays in the surroundings, with no name.";
const CHILDCARE = "A childcare centre or kindergarten. Childcare centres stay blank: it stays in the surroundings, with no name.";

export const school: School = {
  id: "nju",
  /** The middle of the grounds of the Xianlin campus, way/89910837. */
  origin: { lat: 32.1197, lon: 118.9531 },
  /** The Xianlin campus. */
  sun: { lat: 32.1197, lon: 118.9531 },
  weather:
    "https://api.open-meteo.com/v1/forecast?latitude=32.1197&longitude=118.9531" +
    "&current=temperature_2m,weather_code,cloud_cover,precipitation,wind_speed_10m,wind_direction_10m&timezone=Asia%2FShanghai",
  /** The grounds of the Xianlin campus span about 1,400 m east to west and 1,860 m north to south. */
  campusSpan: { xianlin: 1500 },
  /**
   * Gulou (鼓楼校区, 汉口路22号), 17 km south-west of Xianlin, and Pukou (浦口校区, 学府路8号), across the
   * river: each the box of its grounds in OpenStreetMap (way/88779953 and way/89782182) with about
   * 150 m of margin. The Suzhou campus (苏州校区, 太湖大道1520号) is not drawn: OpenStreetMap maps its
   * grounds (way/887836372) with no building inside them.
   */
  areas: {
    central: XIANLIN,
    remote: [
      { id: "gulou", bbox: [32.0508, 118.7673, 32.0625, 118.7799], osm: "osm/context-nju-gulou.json" },
      { id: "pukou", bbox: [32.1748, 118.6939, 32.1853, 118.7077], osm: "osm/context-nju-pukou.json" },
    ],
  },
  roomCode: { building: NONE, wing: NONE, room: NONE, floorLetters: [], equivalentFloors: [] },
  words: { en },
  /**
   * The rule that picks the University's buildings. OpenStreetMap maps the grounds of each campus
   * (amenity=university, named 南京大学 with the campus), so a building is the University's when its
   * middle lies inside those grounds and OpenStreetMap gives it a name to call it by; its tags say
   * nothing else about whose it is (no operator on any of them). Homes, guest houses and childcare
   * stay in the surroundings with no name, by their `building` value or by their name. Several
   * outlines can carry one name (基础实验楼, 化学化工学院): each is a building of its own.
   */
  osmBuildings: {
    campuses: [
      { id: "xianlin", name: "Xianlin Campus 仙林校区", area: "central", grounds: "way/89910837" },
      { id: "gulou", name: "Gulou Campus 鼓楼校区", area: "gulou", grounds: "way/88779953" },
      { id: "pukou", name: "Pukou Campus 浦口校区", area: "pukou", grounds: "way/89782182" },
    ],
    candidates: [{ building: /./ }],
    steps: [
      { when: { amenity: /^(childcare|kindergarten)$/ }, take: false, reason: CHILDCARE },
      { when: { building: /^kindergarten$/ }, take: false, reason: CHILDCARE },
      { when: { name: /幼儿园|托儿所|child ?care|kindergarten/i }, take: false, reason: CHILDCARE },
      { when: { building: new RegExp(`^(${HOMES.join("|")})$`) }, take: false, reason: HOME },
      { when: { tourism: /^(hotel|guest_house|hostel|motel|apartment)$/ }, take: false, reason: HOME },
      { when: { name: HOME_NAME }, take: false, reason: HOME },
      {
        when: { building: /^ruins$/ },
        take: false,
        reason: "OpenStreetMap maps it as a ruin (building=ruins), not as a building in use. It stays in the surroundings, with no name.",
      },
      {
        when: { building: /^construction$/ },
        take: false,
        reason: `OpenStreetMap maps it as a building under construction (building=construction), not as a building in use. ${SURROUNDINGS}`,
      },
      {
        when: { man_made: /^bridge$/ },
        take: false,
        reason: "A bridge between buildings (man_made=bridge), not a building that stands on the ground. The surroundings keep it as a bridge.",
      },
      {
        // A level of 0 is the ground floor, and a building that starts there stands on the ground.
        when: { "building:min_level": /^(?!0+(\.0+)?$)./ },
        take: false,
        reason:
          "It starts above the ground (building:min_level): a bridge or storeys over a passage, not a building that stands on the ground. The surroundings draw it from the height it starts at, unless it overlaps one of the campus buildings on the map.",
      },
      {
        when: { name: null },
        take: false,
        reason: `No name to call it by: OpenStreetMap gives the campus buildings no building code (ref), and this one no name. ${SURROUNDINGS}`,
      },
      { when: { name: /./ }, take: true, reason: "A named building inside the grounds OpenStreetMap maps as a campus of Nanjing University." },
    ],
    provides:
      "Nanjing University's buildings on its Xianlin, Gulou and Pukou campuses: the named buildings inside the grounds OpenStreetMap maps for each campus (homes, guest houses and childcare left out), with outlines, names, and heights where tagged. Every other building, and the streets, paths, parks, water and trees round them, as surroundings",
  },
  /**
   * The sources the 16 elevation tiles under the three areas name (the x-amz-meta-x-imagery-sources
   * header, logged by scripts/fetch-terrain.ts on 2026-12-11): srtm/N32E118.tif on every tile, and
   * GMTED2010 beside it on 5 of the 6 Gulou tiles and 2 of the 6 Xianlin tiles.
   */
  terrain: {
    name: "NASA Shuttle Radar Topography Mission (SRTM), about 30 m, with GMTED2010 beside it on some tiles, via the AWS Terrain Tiles",
    licence: "SRTM and GMTED2010 data courtesy of the U.S. Geological Survey, in the public domain; tiles by Mapzen/Tilezen.",
  },
  /**
   * PROGRESS.md, "Data sources". The timetable and the course list are published and not read in
   * yet: until they are, the site says so in its own words (locales/en.json, status.absent).
   */
  layers: {
    buildings: "usable",
    indoor: "not-published",
    timetable: "needs-permission",
    calendar: "usable",
    subjects: "needs-permission",
    terrain: "usable",
  },
};
