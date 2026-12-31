import { describe, expect, it } from "vitest";
import { defaultFilters } from "../constants/queryConstants";
import { prepareQueryPayload } from "./queryMappers";

describe("query payload", () => {
  it("starts with Masters > Airline", () => {
    expect(prepareQueryPayload(defaultFilters)).toEqual({ operation: "REPORT", data: { parameterSelection: "MASTERS", document: "AIRLINE" } });
  });

  it("drops blank filters", () => {
    expect(prepareQueryPayload({ ...defaultFilters, document: "" }).data).toEqual({ parameterSelection: "MASTERS" });
  });
});
