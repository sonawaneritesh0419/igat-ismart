import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/tdsCalculationConstants";
import { prepareTdsCalculationPayload } from "./tdsCalculationMappers";

describe("tds calculation payload", () => {
  it("starts with the 1st fortnight of Jan (as on the old screen)", () => {
    expect(prepareTdsCalculationPayload(defaultValues)).toEqual({ operation: "CREATE", data: { fortnight: "1", month: "01" } });
  });

  it("sends the airline", () => {
    expect(prepareTdsCalculationPayload({ ...defaultValues, airline: "6E" }).data.airline).toBe("6E");
  });
});
