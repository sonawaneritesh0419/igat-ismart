import { describe, expect, it } from "vitest";
import { defaultFilters } from "../constants/dataListingConstants";
import { prepareDataListingPayload } from "./dataListingMappers";

describe("data listing payload", () => {
  it("starts as on the old screen: airline refund, all locations, all airlines", () => {
    const { data } = prepareDataListingPayload(defaultFilters);
    expect(data).toEqual({ transactionType: "AIRLINE_REFUND", location: "ALL", airline: "ALL" });
  });

  it("is a REPORT payload with the chosen filters", () => {
    const payload = prepareDataListingPayload({ ...defaultFilters, dateFrom: "2026-12-01", creditCode1: "D001", page: 1 });
    expect(payload.operation).toBe("REPORT");
    expect(payload.data).toMatchObject({ dateFrom: "2026-12-01", creditCode1: "D001", page: 1 });
  });
});
