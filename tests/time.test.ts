import { describe, expect, it } from "vitest";
import {
  addDays,
  campusInstant,
  campusOffsetMinutes,
  campusWallTime,
  daysBetween,
  formatMinutes,
  isoWeekday,
  mondayOf,
  parseIsoDate,
  parseTimeOfDay,
  weekdayFromKey,
} from "../src/shared/time.ts";

describe("Nanjing wall time", () => {
  it("is UTC+8 all year: China keeps one time and no daylight saving", () => {
    expect(campusOffsetMinutes(new Date("2026-01-15T00:00:00Z"))).toBe(480);
    expect(campusOffsetMinutes(new Date("2026-07-15T00:00:00Z"))).toBe(480);
    for (let m = 1; m <= 12; m++) expect(campusOffsetMinutes(campusInstant(`2026-${String(m).padStart(2, "0")}-15`, 12 * 60))).toBe(480);
  });

  it("converts instants to the local date, time and weekday", () => {
    // 16:30 UTC on Sun 23 Aug 2026 is 00:30 on Mon 24 Aug in Nanjing, the first day of the first semester.
    expect(campusWallTime(new Date("2026-08-23T16:30:00Z"))).toEqual({ date: "2026-08-24", minutes: 30, weekday: 1 });
    // 02:15 UTC on Mon 22 Feb 2027 is 10:15 that day, the first day of the second semester.
    expect(campusWallTime(new Date("2027-02-22T02:15:00Z"))).toEqual({ date: "2027-02-22", minutes: 615, weekday: 1 });
  });

  it("round-trips ordinary times", () => {
    for (const [date, minutes] of [
      ["2026-03-02", 9 * 60],
      ["2026-07-20", 10 * 60 + 5],
      ["2026-10-13", 23 * 60 + 59],
      ["2026-12-31", 0],
    ] as const) {
      const w = campusWallTime(campusInstant(date, minutes));
      expect(w.date).toBe(date);
      expect(w.minutes).toBe(minutes);
    }
  });
});

describe("a year with no clock change", () => {
  it("keeps a 10:00 class at 10:00, whole days apart, through the year", () => {
    const before = campusInstant("2026-09-25", 600);
    const after = campusInstant("2026-09-28", 600);
    expect(campusWallTime(before).minutes).toBe(600);
    expect(campusWallTime(after).minutes).toBe(600);
    expect((after.getTime() - before.getTime()) / 3600000).toBe(72);
    expect(campusInstant("2026-10-15", 600).toISOString()).toBe("2026-10-15T02:00:00.000Z");
  });

  it("gives every day 24 hours", () => {
    const len = (d: string) => (campusInstant(addDays(d, 1), 0).getTime() - campusInstant(d, 0).getTime()) / 3600000;
    for (let d = "2026-01-01"; d <= "2026-12-31"; d = addDays(d, 1)) expect(len(d), d).toBe(24);
  });

  it("date arithmetic crosses months and years", () => {
    expect(addDays("2026-09-26", 1)).toBe("2026-09-27");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-04-04", 2)).toBe("2026-04-06");
    expect(daysBetween("2026-09-20", "2026-10-04")).toBe(14);
    expect(isoWeekday("2026-09-27")).toBe(7);
    expect(mondayOf("2026-09-27")).toBe("2026-09-21");
  });
});

describe("calendar helpers", () => {
  it("knows weekdays", () => {
    expect(isoWeekday("2026-10-13")).toBe(2);
    expect(isoWeekday("2026-07-20")).toBe(1);
    expect(isoWeekday("2026-10-25")).toBe(7);
  });
  it("validates dates", () => {
    expect(parseIsoDate("2026-02-30")).toBeNull();
    expect(parseIsoDate("2026-2-3")).toBeNull();
    expect(parseIsoDate("2028-02-29")).toEqual({ y: 2028, m: 2, d: 29 });
  });
  it("parses and formats times of day", () => {
    expect(parseTimeOfDay("9:05")).toBe(545);
    expect(parseTimeOfDay("09:05:00")).toBe(545);
    expect(parseTimeOfDay("1730")).toBe(1050);
    expect(parseTimeOfDay("25:00")).toBeNull();
    expect(parseTimeOfDay("noon")).toBeNull();
    expect(formatMinutes(545)).toBe("09:05");
    expect(formatMinutes(0)).toBe("00:00");
  });
  it("maps weekday keys", () => {
    expect(weekdayFromKey("tue")).toBe(2);
    expect(weekdayFromKey("Sunday")).toBe(7);
    expect(weekdayFromKey("xyz")).toBeNull();
  });
});
