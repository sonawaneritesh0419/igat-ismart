import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/adhocDealApprovalConstants";
import { prepareAdhocDealApprovalPayload } from "./adhocDealApprovalMappers";

describe("adhoc deal approval payload", () => {
  it("starts with one empty sector that is not sent", () => {
    expect(defaultValues.sectors).toHaveLength(1);
    const { data } = prepareAdhocDealApprovalPayload(defaultValues);
    expect(data.sectors).toBeUndefined();
    expect(data).toMatchObject({ calculationBasis: "PERCENTAGE", netOfIata: false });
  });

  it("sends filled sectors only and the value of the chosen basis", () => {
    const empty = defaultValues.sectors[0];
    const payload = prepareAdhocDealApprovalPayload({
      ...defaultValues,
      tourCode: " TC9 ",
      calculationBasis: "NET_NET_FARE",
      percentage: "5",
      costPrice: "4500.00",
      sectors: [{ ...empty, origin: "BOM", destination: "DEL", class1: "Y", carrier1: "6E", weekendChargeApplicable: true }, { ...empty, weekendChargeApplicable: true }],
    });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({ tourCode: "TC9", calculationBasis: "NET_NET_FARE", costPrice: "4500.00" });
    expect(payload.data.percentage).toBeUndefined();
    expect(payload.data.sectors).toEqual([{ origin: "BOM", destination: "DEL", class1: "Y", carrier1: "6E", weekendChargeApplicable: true }]);
  });
});
