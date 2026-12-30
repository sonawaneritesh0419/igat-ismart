import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/chargeSlipStatementConstants";
import { prepareChargeSlipStatementPayload } from "./chargeSlipStatementMappers";

describe("charge slip statement payload", () => {
  it("sends the filters and the tagged charge slips", () => {
    const payload = prepareChargeSlipStatementPayload({ ...defaultValues, batchNumber: " 291226 ", airline: "6E" }, ["r1", "r3"]);
    expect(payload).toEqual({ operation: "CREATE", data: { batchNumber: "291226", airline: "6E", items: ["r1", "r3"] } });
  });

  it("sends no items key when nothing is tagged", () => {
    expect(prepareChargeSlipStatementPayload(defaultValues).data).toEqual({});
  });
});
