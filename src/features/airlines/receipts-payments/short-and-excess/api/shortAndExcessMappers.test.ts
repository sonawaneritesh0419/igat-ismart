import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/shortAndExcessConstants";
import { prepareShortAndExcessPayload } from "./shortAndExcessMappers";

describe("short and excess payload", () => {
  it("starts as in the old screen: debit balances, short and excess account", () => {
    const { data } = prepareShortAndExcessPayload(defaultValues);
    expect(data).toMatchObject({ writeOff: "DEBIT_BALANCES", debitAccount: "412071", knockOff: false });
  });

  it("builds a CREATE payload with trimmed values", () => {
    const payload = prepareShortAndExcessPayload({ ...defaultValues, creditAccount: "2001", amount: "12.50", knockOff: true });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ creditAccount: "2001", amount: "12.50", knockOff: true });
  });
});
