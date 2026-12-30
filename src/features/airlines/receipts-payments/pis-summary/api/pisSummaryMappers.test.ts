import { describe, expect, it } from "vitest";
import { preparePisSummaryPayload } from "./pisSummaryMappers";

describe("PIS summary payload", () => {
  it("is a REPORT payload with the filters", () => {
    const payload = preparePisSummaryPayload({ dateFrom: "2026-12-01", dateTo: "2026-12-29", location: "BOM", reportType: "CASH_BALANCE_DETAIL" });
    expect(payload.operation).toBe("REPORT");
    expect(payload.data).toMatchObject({ location: "BOM", reportType: "CASH_BALANCE_DETAIL" });
  });

  it("drops the location when All location is ticked", () => {
    expect(preparePisSummaryPayload({ location: "BOM", allLocations: true }).data).toEqual({ allLocations: true });
  });
});
