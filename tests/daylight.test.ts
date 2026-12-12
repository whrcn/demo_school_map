import { describe, expect, it } from "vitest";
import { nightAmount, sunAt } from "../src/shared/daylight.ts";
import { school as nju } from "../src/schools/nju/school.ts";

/** The highest the sun climbs on a day, sampled each minute, and where it stands then. */
function noon(date: string): { minutes: number; azimuth: number; elevation: number } {
  let best = { minutes: 0, azimuth: 0, elevation: -90 };
  for (let m = 0; m < 1440; m++) {
    const s = sunAt(nju, date, m);
    if (s.elevation > best.elevation) best = { minutes: m, ...s };
  }
  return best;
}

describe("the sun over the Xianlin campus", () => {
  it("climbs to 90° less the latitude, plus or minus the tilt of the earth, at the solstices", () => {
    // 90 - 32.12 + 23.44 in June, 90 - 32.12 - 23.44 in December.
    expect(noon("2026-06-21").elevation).toBeCloseTo(81.3, 0);
    expect(noon("2026-12-21").elevation).toBeCloseTo(34.4, 0);
    expect(noon("2026-03-20").elevation).toBeCloseTo(57.9, 0);
  });

  it("stands due south at its highest, a few minutes after 12:00 all year", () => {
    // Xianlin is 1.05° west of the 120° meridian of China's time, so solar noon comes about 4 minutes
    // after 12:00, moved by the equation of time: near 12:06 in June and 12:02 in December.
    const summer = noon("2026-06-21");
    // At 81° up the sun's bearing turns about 1.5° a minute, and the day is sampled each minute.
    expect(Math.abs(summer.azimuth - 180)).toBeLessThan(3);
    expect(summer.minutes).toBeGreaterThanOrEqual(12 * 60 + 2);
    expect(summer.minutes).toBeLessThanOrEqual(12 * 60 + 10);
    const winter = noon("2026-12-21");
    expect(Math.abs(winter.azimuth - 180)).toBeLessThan(2);
    expect(winter.minutes).toBeGreaterThanOrEqual(11 * 60 + 58);
    expect(winter.minutes).toBeLessThanOrEqual(12 * 60 + 6);
  });

  it("rises and sets at Nanjing's published times, within a few minutes", () => {
    // Sunrise and sunset are when the sun's centre is 0.83° below the horizon.
    // Nanjing, 2026-06-21: about 04:59 and 19:14. 2026-12-21: about 07:02 and 17:04.
    for (const [date, m] of [
      ["2026-06-21", 4 * 60 + 59],
      ["2026-06-21", 19 * 60 + 14],
      ["2026-12-21", 7 * 60 + 2],
      ["2026-12-21", 17 * 60 + 4],
    ] as const) {
      expect(sunAt(nju, date, m).elevation, `${date} ${m}`).toBeGreaterThan(-0.83 - 1);
      expect(sunAt(nju, date, m).elevation, `${date} ${m}`).toBeLessThan(-0.83 + 1);
    }
  });

  it("rises in the east and sets in the west, further north in summer", () => {
    const summerMorning = sunAt(nju, "2026-06-21", 6 * 60).azimuth;
    const winterMorning = sunAt(nju, "2026-12-21", 8 * 60).azimuth;
    expect(summerMorning).toBeGreaterThan(50);
    expect(summerMorning).toBeLessThan(90);
    expect(winterMorning).toBeGreaterThan(105);
    expect(winterMorning).toBeLessThan(135);
    expect(sunAt(nju, "2026-06-21", 18 * 60 + 30).azimuth).toBeGreaterThan(270);
    expect(sunAt(nju, "2026-06-21", 18 * 60 + 30).azimuth).toBeLessThan(310);
  });

  it("keeps the same clock all year: solar noon moves by the equation of time only", () => {
    const all = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"].map((m) => noon(`2026-${m}-15`).minutes);
    // The equation of time runs from about -14 minutes (February) to +16 (November).
    expect(Math.min(...all)).toBeGreaterThanOrEqual(11 * 60 + 45);
    expect(Math.max(...all)).toBeLessThanOrEqual(12 * 60 + 22);
  });
});

describe("night", () => {
  it("is full at midnight, none at noon, and half done at sunrise and sunset", () => {
    expect(nightAmount(nju, "2026-12-21", 0)).toBe(1);
    expect(nightAmount(nju, "2026-12-21", 12 * 60 + 2)).toBe(0);
    expect(nightAmount(nju, "2026-06-21", 12 * 60 + 6)).toBe(0);
    expect(nightAmount(nju, "2026-06-21", 4 * 60 + 59)).toBeGreaterThan(0.35);
    expect(nightAmount(nju, "2026-06-21", 4 * 60 + 59)).toBeLessThan(0.65);
    expect(nightAmount(nju, "2026-12-21", 17 * 60 + 4)).toBeGreaterThan(0.35);
    expect(nightAmount(nju, "2026-12-21", 17 * 60 + 4)).toBeLessThan(0.65);
  });

  it("comes later on a summer evening than on a winter one", () => {
    expect(nightAmount(nju, "2026-06-21", 18 * 60 + 30)).toBe(0);
    expect(nightAmount(nju, "2026-12-21", 18 * 60 + 30)).toBe(1);
  });
});
