import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/chequeDishonourConstants";
import { fromChequeDishonourDetails, prepareChequeDishonourPayload } from "./chequeDishonourMappers";

describe("cheque dishonour payload", () => {
  it("starts with 0 bank charges and taxes", () => {
    const { data } = prepareChequeDishonourPayload(defaultValues);
    expect(data).toMatchObject({ bankCharges: "0", igst: "0", cgst: "0", sgst: "0" });
  });

  it("Get details fills only the detail fields and the charges go in the payload", () => {
    const values = fromChequeDishonourDetails({ values: { voucherDate: "2026-01-01", gst: "21.24", amount: "12500.00", bankCharges: "118.00" } });
    expect(values).toEqual({ amount: "12500.00", bankCharges: "118.00" });
    const payload = prepareChequeDishonourPayload({ ...defaultValues, ...values, igst: "21.24" });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ amount: "12500.00", bankCharges: "118.00", igst: "21.24" });
  });
});
