import { describe, expect, it } from "vitest";
import {
  formatAmount,
  formatCompactAmount,
  multiplyAmount,
  parseOptionalNumber,
  subtractAmounts,
  sumAmounts,
} from "@/shared/utils";

describe("money (paise, no floating point errors)", () => {
  it("adds and subtracts exactly", () => {
    expect(sumAmounts(["0.1", "0.2"])).toBe("0.30");
    expect(sumAmounts(["10.10", "", null, "5"])).toBe("15.10");
    expect(subtractAmounts("100", "0.01")).toBe("99.99");
    expect(subtractAmounts("1", "2.5")).toBe("-1.50");
  });
  it("multiplies amount by quantity (weight x rate), rounding half up", () => {
    expect(multiplyAmount("85.40", "12.5")).toBe("1067.50");
    expect(multiplyAmount("500", "3")).toBe("1500.00");
    expect(multiplyAmount("0.05", "0.5")).toBe("0.03");
    expect(multiplyAmount("", "3")).toBe("0.00");
  });
  it("optional number is never 0 or NaN by mistake", () => {
    expect(parseOptionalNumber("")).toBeUndefined();
    expect(parseOptionalNumber("abc")).toBeUndefined();
    expect(parseOptionalNumber("0")).toBe(0);
  });
});

describe("amount display", () => {
  it("Indian grouping with 2 decimals", () => {
    expect(formatAmount("1234567.5")).toBe("12,34,567.50");
    expect(formatAmount("999")).toBe("999.00");
    expect(formatAmount("-1000", { currency: true })).toBe("-₹1,000.00");
    expect(formatAmount("")).toBe("");
    expect(formatAmount("abc")).toBe("");
  });
  it("compact amount for chart axis", () => {
    expect(formatCompactAmount(950)).toBe("₹950");
    expect(formatCompactAmount(1500)).toBe("₹1.5K");
    expect(formatCompactAmount(900000)).toBe("₹9L");
    expect(formatCompactAmount(12_500_000)).toBe("₹1.3Cr");
  });
});
