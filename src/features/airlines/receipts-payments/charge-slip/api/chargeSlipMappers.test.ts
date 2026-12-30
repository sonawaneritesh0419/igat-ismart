import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/chargeSlipConstants";
import { prepareChargeSlipPayload } from "./chargeSlipMappers";

describe("charge slip payload", () => {
  it("starts as in the old screen: Amex, batch no. from today, credit card control", () => {
    const { data } = prepareChargeSlipPayload(defaultValues);
    expect(data).toMatchObject({ chargeType: "AMEX", validUptoMonth: "01", debitAccount: "TC005" });
    expect(data.batchNumber).toMatch(/^\d{6}$/);
  });

  it("builds a CREATE payload with the last 4 card digits only", () => {
    const payload = prepareChargeSlipPayload({ ...defaultValues, cardLastFour: " 4321 ", amount: "8000.00", approvalCode: "AP77" });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ cardLastFour: "4321", amount: "8000.00", approvalCode: "AP77" });
  });
});
