import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/gsaCalculationConstants";
import { prepareGsaCalculationPayload } from "./gsaCalculationMappers";

describe("gsa calculation payload", () => {
  it("starts as on the old screen: sale, 1st fortnight, Jan", () => {
    expect(prepareGsaCalculationPayload(defaultValues).data).toEqual({ saleOrRefund: "SALE", fortnight: "1", month: "01" });
  });

  it("sends the GSA commission % as text", () => {
    const payload = prepareGsaCalculationPayload({ ...defaultValues, airline: "6E", gsaCommissionPercent: " 2.50 ", location: "BOM" });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ airline: "6E", gsaCommissionPercent: "2.50", location: "BOM" });
  });
});
