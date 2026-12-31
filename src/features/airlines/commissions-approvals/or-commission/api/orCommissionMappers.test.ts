import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/orCommissionConstants";
import { prepareOrCommissionPayload } from "./orCommissionMappers";

describe("or commission payload", () => {
  it("starts as on the old screen: all locations, 1st fortnight, Jan, sale", () => {
    expect(prepareOrCommissionPayload(defaultValues).data).toEqual({ location: "ALL", fortnight: "1", month: "01", saleOrRefund: "SALE" });
  });

  it("builds a CREATE payload with airline and station", () => {
    const payload = prepareOrCommissionPayload({ ...defaultValues, airline: "6E", station: "BOM", saleOrRefund: "REFUND" });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ airline: "6E", station: "BOM", saleOrRefund: "REFUND" });
  });
});
