import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/journalVoucherConstants";
import { prepareJournalVoucherPayload } from "./journalVoucherMappers";

describe("journal voucher payload", () => {
  it("starts with today's date and nothing else", () => {
    const { data } = prepareJournalVoucherPayload(defaultValues);
    expect(Object.keys(data)).toEqual(["voucherDate"]);
  });

  it("builds a CREATE payload with trimmed values", () => {
    const payload = prepareJournalVoucherPayload({ ...defaultValues, particulars: " Adjustment ", debitAccount: "2001", creditAccount: "4001", amount: "100.00" });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ particulars: "Adjustment", debitAccount: "2001", creditAccount: "4001", amount: "100.00" });
  });
});
