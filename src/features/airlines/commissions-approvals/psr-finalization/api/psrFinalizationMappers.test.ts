import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/psrFinalizationConstants";
import { preparePsrFinalizationPayload } from "./psrFinalizationMappers";

describe("psr finalization payload", () => {
  it("starts with all airlines and the 1st fortnight", () => {
    expect(preparePsrFinalizationPayload(defaultValues)).toEqual({ operation: "CREATE", data: { airline: "ALL", fortnight: "1" } });
  });

  it("sends the chosen month", () => {
    expect(preparePsrFinalizationPayload({ ...defaultValues, airline: "6E", month: "03" }).data).toEqual({ airline: "6E", fortnight: "1", month: "03" });
  });
});
