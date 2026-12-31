import { describe, expect, it } from "vitest";
import { defaultFilters } from "../constants/psrReportConstants";
import { preparePsrReportPayload } from "./psrReportMappers";

describe("psr report payload", () => {
  it("starts with all locations and PSR type sale", () => {
    expect(preparePsrReportPayload(defaultFilters).data).toEqual({ location: "ALL", psrType: "SALE" });
  });

  it("sends both stations", () => {
    const { data } = preparePsrReportPayload({ ...defaultFilters, station: "LKW", stationGroup: "MU_ALL_INDIA" });
    expect(data).toMatchObject({ station: "LKW", stationGroup: "MU_ALL_INDIA" });
  });
});
