import { describe, expect, it } from "vitest";
import { formatDisplayDate, parseApiDate, toApiDate } from "@/shared/utils";

describe("dates", () => {
  it("sends yyyy-MM-dd and shows 07 Dec 2026", () => {
    expect(toApiDate(new Date(2026, 11, 7))).toBe("2026-12-07");
    expect(formatDisplayDate("2026-12-07")).toBe("07 Dec 2026");
    expect(formatDisplayDate("")).toBe("");
  });
  it("rejects impossible dates", () => {
    expect(parseApiDate("2026-02-31")).toBeUndefined();
  });
});
