import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/incentivePayableConstants";
import { prepareIncentivePayablePayload } from "./incentivePayableMappers";

describe("incentive payable payload", () => {
  it("starts with date of issue", () => {
    expect(prepareIncentivePayablePayload(defaultValues).data).toEqual({ dateType: "DATE_OF_ISSUE" });
  });

  it("sends the period", () => {
    const payload = prepareIncentivePayablePayload({ ...defaultValues, agent: "AG0001", fromDate: "2026-12-01", toDate: "2026-12-15" });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ agent: "AG0001", fromDate: "2026-12-01", toDate: "2026-12-15" });
  });
});
