import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/updationsConstants";
import { prepareUpdationsPayload } from "./updationsMappers";

describe("updations payload", () => {
  it("starts with the Master module", () => {
    expect(prepareUpdationsPayload(defaultValues)).toEqual({ operation: "CREATE", data: { moduleName: "MASTER" } });
  });

  it("sends the chosen description", () => {
    expect(prepareUpdationsPayload({ ...defaultValues, description: "DEAL_DELETE" }).data.description).toBe("DEAL_DELETE");
  });
});
