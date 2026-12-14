import { describe, expect, it } from "vitest";
import { cleanParams, compactBody, fillPathParams, hasAllPermissions, hasAnyPermission } from "@/shared/utils";

describe("permission checks (all and any)", () => {
  it("all: every needed permission must be there", () => {
    expect(hasAllPermissions(["a", "b"], ["a", "b"])).toBe(true);
    expect(hasAllPermissions(["a"], ["a", "b"])).toBe(false);
    expect(hasAllPermissions([], [])).toBe(true);
  });
  it("any: one is enough", () => {
    expect(hasAnyPermission(["a"], ["b", "a"])).toBe(true);
    expect(hasAnyPermission(["a"], ["b"])).toBe(false);
    expect(hasAnyPermission([], [])).toBe(true);
  });
});

describe("cleanParams", () => {
  it("removes empty, null and undefined; trims text; keeps 0 and false", () => {
    expect(cleanParams({ a: "", b: null, c: undefined, d: " x ", e: 0, f: false, g: ["", "y"] })).toEqual({
      d: "x",
      e: 0,
      f: false,
      g: ["y"],
    });
    expect(cleanParams({ a: "" })).toBeUndefined();
  });
});

describe("fillPathParams", () => {
  it("fills and encodes path parameters", () => {
    expect(fillPathParams("/a/:code/b/:id", { code: "A I", id: 5 })).toBe("/a/A%20I/b/5");
    expect(() => fillPathParams("/a/:x", {})).toThrow();
  });
});

describe("compactBody", () => {
  it("trims text, drops empty fields, empty grid rows and omitted keys", () => {
    const body = compactBody(
      {
        name: "  Sky  ",
        remarks: "   ",
        amount: "100",
        total: "100",
        active: false,
        lines: [
          { sector: " BOM-DEL ", fare: "" },
          { sector: "", fare: "" },
        ],
      },
      ["total"],
    );
    expect(body).toEqual({ name: "Sky", amount: "100", active: false, lines: [{ sector: "BOM-DEL" }] });
  });
});
