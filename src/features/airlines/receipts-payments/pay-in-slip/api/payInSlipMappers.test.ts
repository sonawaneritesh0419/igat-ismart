import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/payInSlipConstants";
import { preparePayInSlipPayload } from "./payInSlipMappers";

describe("pay-in slip payload", () => {
  it("cash deposit: sends denominations, not document / clearing type", () => {
    const { data } = preparePayInSlipPayload({ ...defaultValues, amount: "2500.00", denominations: { "500": "5" } });
    expect(data).toMatchObject({ depositType: "CASH", amount: "2500.00", denominations: { "500": "5" } });
    expect(data.documentType).toBeUndefined();
    expect(data.clearingType).toBeUndefined();
  });

  it("cheque deposit: sends document and clearing type, no denominations", () => {
    const payload = preparePayInSlipPayload({ ...defaultValues, depositType: "CHEQUE", bank: "HDFC", denominations: { "500": "5" } });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ depositType: "CHEQUE", documentType: "CHEQUE", clearingType: "LOCAL", bank: "HDFC" });
    expect(payload.data.denominations).toBeUndefined();
  });
});
