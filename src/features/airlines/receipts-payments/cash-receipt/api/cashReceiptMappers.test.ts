import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/cashReceiptConstants";
import { prepareCashReceiptPayload } from "./cashReceiptMappers";

describe("cash receipt payload", () => {
  it("starts as in the old screen: Sale, cash account, checkboxes off", () => {
    const { data } = prepareCashReceiptPayload(defaultValues);
    expect(data).toMatchObject({ type: "SALE", debitAccount: "152000", knockOff: false, form60Received: false });
    expect(data.voucherDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("builds a CREATE payload with trimmed values", () => {
    const payload = prepareCashReceiptPayload({ ...defaultValues, amount: "1500.00", panNumber: " ABCDE1234F ", knockOff: true });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ amount: "1500.00", panNumber: "ABCDE1234F", knockOff: true });
    expect(payload.data.remarks).toBeUndefined();
  });
});
