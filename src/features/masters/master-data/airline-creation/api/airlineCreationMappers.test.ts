import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/airlineCreationConstants";
import { prepareAirlineCreationPayload, toAirlineCreationRequest } from "./airlineCreationMappers";

describe("airline creation payload", () => {
  it("keeps the default status and every checkbox as true / false", () => {
    const body = toAirlineCreationRequest(defaultValues);
    expect(body.status).toBe("INTERNATIONAL");
    expect(body.vusaComponentsRequired).toBe(false);
    expect(body.csrReportingAsPerManifest).toBe(false);
    expect(body.name).toBeUndefined();
  });

  it("builds a CREATE payload with trimmed values", () => {
    const payload = prepareAirlineCreationPayload({
      ...defaultValues,
      name: "  Air Test  ",
      status: "DOMESTIC",
      rm2: "RM two",
      voidChargesMandatory: true,
      voidCharges: "150.00",
    });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({
      name: "Air Test",
      status: "DOMESTIC",
      rm2: "RM two",
      voidChargesMandatory: true,
      voidCharges: "150.00",
    });
    expect(JSON.parse(JSON.stringify(payload))).toEqual(payload);
  });
});
