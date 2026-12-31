import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/subsequentKnockOffConstants";
import { prepareSubsequentKnockOffPayload } from "./subsequentKnockOffMappers";

describe("subsequent knock off payload", () => {
  it("starts as on the old screen: debit with credit, airline invoice", () => {
    expect(prepareSubsequentKnockOffPayload(defaultValues).data).toEqual({ adjustmentType: "DEBIT_WITH_CREDIT", documentType: "AIRLINE_INVOICE" });
  });

  it("adds the tagged rows", () => {
    const payload = prepareSubsequentKnockOffPayload({ ...defaultValues, agent: "AG0001", documentNumber: " INV/1 " }, ["r1", "r2"]);
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ agent: "AG0001", documentNumber: "INV/1", items: ["r1", "r2"] });
  });
});
