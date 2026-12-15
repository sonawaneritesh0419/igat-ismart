import { describe, expect, it } from "vitest";
import { z } from "zod";
import { dateRangeRule, isStrongPassword, maskEmail, maskMobile, numberRangeRule, PASSWORD_RULES, sameValueRule, v } from "@/shared/utils";

// Validators from (Login, Change password, and common rules). Screen-level validation has been disabled.
const ok = (schema: z.ZodType, value: unknown) => schema.safeParse(value).success;

describe("validators", () => {
  it("PAN, GSTIN, pincode, phone, email, airline and IATA codes", () => {
    expect(v.pan().parse("abcde1234f")).toBe("ABCDE1234F");
    expect(ok(v.pan(), "ABCD1234F")).toBe(false);
    expect(ok(v.gstin(), "27AAPFU0939F1ZV")).toBe(true);
    expect(ok(v.gstin(), "27AAPFU0939F1AV")).toBe(false);
    expect(ok(v.pincode(), "400001")).toBe(true);
    expect(ok(v.pincode(), "040001")).toBe(false);
    expect(ok(v.phone(), "9876543210")).toBe(true);
    expect(ok(v.phone(), "1234567890")).toBe(false);
    expect(ok(v.email(), "a@b.co")).toBe(true);
    expect(ok(v.airlineCode(), "6e")).toBe(true);
    expect(ok(v.iataAgentCode(), "1234567")).toBe(true);
  });
  it("amounts", () => {
    expect(ok(v.amount(), "10.50")).toBe(true);
    expect(ok(v.amount(), "10.505")).toBe(false);
    expect(ok(v.amount(), "")).toBe(false);
    expect(ok(v.amount({ allowZero: false }), "0")).toBe(false);
    expect(ok(v.amount({ allowNegative: true }), "-5")).toBe(true);
    expect(v.optionalAmount().parse("")).toBeUndefined();
  });
  it("optional text becomes undefined", () => {
    expect(v.optionalText().parse("   ")).toBeUndefined();
    expect(v.optionalText().parse(" x ")).toBe("x");
  });
  it("dates and rules between fields", () => {
    expect(ok(v.date(), "2026-12-07")).toBe(true);
    expect(ok(v.date(), "07-12-2026")).toBe(false);
    const range = z.object({ from: z.string(), to: z.string() }).superRefine(dateRangeRule("from", "to"));
    expect(range.safeParse({ from: "2026-12-07", to: "2026-12-01" }).success).toBe(false);
    expect(range.safeParse({ from: "2026-12-01", to: "2026-12-07" }).success).toBe(true);
    const numbers = z.object({ a: z.string(), b: z.string() }).superRefine(numberRangeRule("a", "b"));
    expect(numbers.safeParse({ a: "100", b: "99" }).success).toBe(false);
    const same = z.object({ x: z.string(), y: z.string() }).superRefine(sameValueRule("x", "y"));
    const result = same.safeParse({ x: "a", y: "b" });
    expect(result.success).toBe(false);
    expect(result.error!.issues[0].path).toEqual(["y"]);
  });
});

// password requirements & OTP target mask

describe("password rules (Phase 16)", () => {
  it("needs all five requirements", () => {
    expect(PASSWORD_RULES).toHaveLength(5);
    expect(isStrongPassword("Igat@2026")).toBe(true);
    for (const weak of ["Igat@20", "igat@2026", "IGAT@2026", "Igat@abcd", "Igat2026x"]) {
      expect(isStrongPassword(weak)).toBe(false);
    }
  });

  it("masks email and mobile", () => {
    expect(maskEmail("user@gmail.com")).toBe("u***@gmail.com");
    expect(maskMobile("9912347578")).toBe("99****7578");
  });
});
