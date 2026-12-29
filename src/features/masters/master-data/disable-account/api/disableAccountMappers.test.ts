import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/disableAccountConstants";
import { fromDisableAccountDetails, prepareDisableAccountPayload, toDisableAccountRequest } from "./disableAccountMappers";

describe("disable account payload", () => {
  it("keeps both checkboxes as true / false", () => {
    const body = toDisableAccountRequest(defaultValues);
    expect(body.accountDisabled).toBe(false);
    expect(body.sez).toBe(false);
    expect(body.debtor).toBeUndefined();
  });

  it("fills only this form's keys from Get details", () => {
    const values = fromDisableAccountDetails({ values: { type: "AGENT", city: "Mumbai", bomCode: "B01", debtor: "X" } });
    expect(values).toEqual({ city: "Mumbai", bomCode: "B01" });
  });

  it("builds an UPDATE payload with trimmed values", () => {
    const payload = prepareDisableAccountPayload({ ...defaultValues, debtor: "LN00011433", city: " Mumbai ", accountDisabled: true, sez: true });
    expect(payload.operation).toBe("UPDATE");
    expect(payload.data).toMatchObject({ debtor: "LN00011433", city: "Mumbai", accountDisabled: true, sez: true });
    expect(JSON.parse(JSON.stringify(payload))).toEqual(payload);
  });
});
