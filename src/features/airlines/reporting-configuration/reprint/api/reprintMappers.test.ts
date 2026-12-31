import { describe, expect, it } from "vitest";
import { defaultFilters } from "../constants/reprintConstants";
import { prepareReprintPayload } from "./reprintMappers";

describe("reprint payload", () => {
  it("starts with Airlines invoice", () => {
    expect(prepareReprintPayload(defaultFilters).data).toEqual({ documentType: "AIRLINES_INVOICE" });
  });

  it("sends the document number and copy type", () => {
    expect(prepareReprintPayload({ ...defaultFilters, documentNumber: "AI/1", type: "DUPLICATE" }).data).toMatchObject({ documentNumber: "AI/1", type: "DUPLICATE" });
  });
});
