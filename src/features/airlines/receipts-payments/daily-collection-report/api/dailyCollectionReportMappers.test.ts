import { describe, expect, it } from "vitest";
import { prepareDailyCollectionReportPayload } from "./dailyCollectionReportMappers";

describe("daily collection report payload", () => {
  it("is a REPORT payload with the filters", () => {
    const payload = prepareDailyCollectionReportPayload({ date: "2026-12-29", location: "BOM", paymentType: "CASH", page: 1 });
    expect(payload).toEqual({ operation: "REPORT", data: { date: "2026-12-29", location: "BOM", paymentType: "CASH", page: 1 } });
  });

  it("drops the user when All users is ticked", () => {
    expect(prepareDailyCollectionReportPayload({ user: "E001", allUsers: true }).data).toEqual({ allUsers: true });
  });
});
