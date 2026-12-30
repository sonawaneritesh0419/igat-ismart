import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/bankReceiptConstants";
import { prepareBankReceiptPayload } from "./bankReceiptMappers";

describe("bank receipt payload", () => {
  it("starts as in the old screen: Sale, Cheque, Local, cheques in hand", () => {
    const { data } = prepareBankReceiptPayload(defaultValues);
    expect(data).toMatchObject({ receiptType: "SALE", instrumentType: "CHEQUE", clearingType: "LOCAL", debitAccount: "152102", chargeSlipKnockOff: false });
  });

  it("builds a CREATE payload with trimmed values", () => {
    const payload = prepareBankReceiptPayload({ ...defaultValues, instrumentNumber: " 004512 ", amount: "25000.00", bankCharges: "50.00" });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ instrumentNumber: "004512", amount: "25000.00", bankCharges: "50.00" });
    expect(payload.data.adjustAmount).toBeUndefined();
  });
});
