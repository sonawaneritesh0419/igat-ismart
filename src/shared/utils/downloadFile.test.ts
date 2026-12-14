import { describe, expect, it } from "vitest";
import { fileNameFromDisposition } from "@/shared/utils";

describe("download file name", () => {
  it("reads content-disposition, with fallback", () => {
    expect(fileNameFromDisposition('attachment; filename="r.pdf"', "x")).toBe("r.pdf");
    expect(fileNameFromDisposition("attachment; filename*=UTF-8''Daily%20report.xlsx", "x")).toBe("Daily report.xlsx");
    expect(fileNameFromDisposition(null, "fallback.csv")).toBe("fallback.csv");
  });
});
