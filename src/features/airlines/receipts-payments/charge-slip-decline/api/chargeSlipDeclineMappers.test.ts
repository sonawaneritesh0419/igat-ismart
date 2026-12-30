import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/chargeSlipDeclineConstants";
import { fromChargeSlipDeclineDetails, prepareChargeSlipDeclinePayload } from "./chargeSlipDeclineMappers";

describe("charge slip decline payload", () => {
  it("sends the search fields with Amex as the default type", () => {
    const { data } = prepareChargeSlipDeclinePayload({ ...defaultValues, chargeSlipNumber: " CS001 " });
    expect(data).toMatchObject({ chargeSlipNumber: "CS001", type: "AMEX" });
  });

  it("Get details fills only the detail fields", () => {
    const values = fromChargeSlipDeclineDetails({ values: { voucherDate: "2026-01-01", type: "SALE", debtor: "AG0001", amount: "12500.00" } });
    expect(values).toEqual({ debtor: "AG0001", amount: "12500.00" });
    const payload = prepareChargeSlipDeclinePayload({ ...defaultValues, ...values });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ debtor: "AG0001", amount: "12500.00" });
  });
});
