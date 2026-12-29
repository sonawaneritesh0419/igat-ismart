import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/zoneEntryConstants";
import { prepareZoneEntryPayload, toZoneEntryRequest } from "./zoneEntryMappers";

describe("zone entry payload", () => {
  it("starts with Zone 1 and one empty city code row that is not sent", () => {
    expect(defaultValues.cityCodes).toHaveLength(1);
    const body = toZoneEntryRequest(defaultValues);
    expect(body.zone).toBe("ZONE_1");
    expect(body.cityCodes).toBeUndefined();
  });

  it("builds a CREATE payload with trimmed city codes and no empty rows", () => {
    const payload = prepareZoneEntryPayload({
      ...defaultValues,
      airline: "6E",
      tourCode: "  TC01 ",
      cityCodes: [{ code: " BOM " }, { code: "" }, { code: "DEL" }],
    });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toEqual({ zone: "ZONE_1", airline: "6E", tourCode: "TC01", cityCodes: ["BOM", "DEL"] });
    expect(JSON.parse(JSON.stringify(payload))).toEqual(payload);
  });
});
