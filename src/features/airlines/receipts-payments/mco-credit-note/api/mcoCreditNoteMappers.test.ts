import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/mcoCreditNoteConstants";
import { prepareMcoCreditNotePayload } from "./mcoCreditNoteMappers";

describe("mco credit note payload", () => {
  it("starts with MCO issued in India and sends no net credit", () => {
    const { data } = prepareMcoCreditNotePayload(defaultValues);
    expect(data.mcoType).toBe("INDIA");
    expect(data).not.toHaveProperty("netCredit");
  });

  it("builds a CREATE payload with passenger names and amounts", () => {
    const payload = prepareMcoCreditNotePayload({ ...defaultValues, surname: " Rao ", firstName: "Asha", mcoFare: "1000.00", iataCommission: "50.00", netCredit: "950.00" });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ surname: "Rao", firstName: "Asha", mcoFare: "1000.00", iataCommission: "50.00" });
    expect(payload.data).not.toHaveProperty("netCredit");
  });
});
