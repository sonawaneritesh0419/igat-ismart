import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/parametricSetupConstants";
import { prepareParametricSetupPayload } from "./parametricSetupMappers";

describe("parametric setup payload", () => {
  it("sends nothing but an empty section list when no box is ticked", () => {
    expect(prepareParametricSetupPayload(defaultValues)).toEqual({ operation: "UPDATE", data: { sections: [] } });
  });

  it("sends only the ticked sections, with filled rows only", () => {
    const payload = prepareParametricSetupPayload({
      ...defaultValues,
      sections: { ...defaultValues.sections, accountingControls: true, bankAccounts: true },
      accountingControls: { ...defaultValues.accountingControls, tdsOnHandling194H: true },
      bankAccounts: [{ description: " HDFC Mumbai ", sunCode: "153001" }, { description: "", sunCode: "" }],
    });
    expect(payload.data.sections).toEqual(["accountingControls", "bankAccounts"]);
    expect(payload.data.accountingControls?.tdsOnHandling194H).toBe(true);
    expect(payload.data.bankAccounts).toEqual([{ description: "HDFC Mumbai", sunCode: "153001" }]);
    expect(payload.data).not.toHaveProperty("processControl");
    expect(payload.data).not.toHaveProperty("sunGlCodes");
  });

  it("keeps the Sun G.L codes when that section is ticked", () => {
    const { data } = prepareParametricSetupPayload({ ...defaultValues, sections: { ...defaultValues.sections, sunGlCodes: true } });
    expect(data.sunGlCodes?.cashAccount).toBe("152000");
    expect(data.sunGlCodes?.imprestControlCashVoucher).toBe("0");
  });
});
