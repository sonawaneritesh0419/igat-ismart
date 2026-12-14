import { describe, expect, it } from "vitest";
import { normalizeOptions, optionLabel } from "./fieldOptions";

describe("dropdown options", () => {
  it("lookup {code, name} and {value, label} both work", () => {
    expect(normalizeOptions([{ code: "AI", name: "Air India" }, { value: "EK", label: "Emirates" }])).toEqual([
      { value: "AI", label: "Air India" },
      { value: "EK", label: "Emirates" },
    ]);
  });
  it("optionLabel shows the name, or the code when not found", () => {
    const airlines = [{ code: "AI", name: "Air India" }];
    expect(optionLabel(airlines, "AI")).toBe("Air India");
    expect(optionLabel(airlines, "QF")).toBe("QF");
    expect(optionLabel(airlines, "")).toBe("");
  });
});
