import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/cashPaymentConstants";
import { prepareCashPaymentPayload } from "./cashPaymentMappers";

describe("cash payment payload", () => {
  it("starts as in the old screen: Imprest, imprest control to cash account", () => {
    const { data } = prepareCashPaymentPayload(defaultValues);
    expect(data).toMatchObject({ type: "IMPREST", debitAccount: "0", creditAccount: "152000" });
  });

  it("builds a CREATE payload with trimmed values", () => {
    const payload = prepareCashPaymentPayload({ ...defaultValues, type: "EXPENSE", particulars: " Taxi ", amount: "450.00" });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ type: "EXPENSE", particulars: "Taxi", amount: "450.00" });
  });
});
