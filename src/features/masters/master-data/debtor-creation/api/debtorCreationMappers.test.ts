import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/debtorCreationConstants";
import { prepareDebtorCreationPayload, toDebtorCreationRequest } from "./debtorCreationMappers";

describe("debtor creation payload", () => {
  it("keeps the old system defaults and every checkbox as true / false", () => {
    const body = toDebtorCreationRequest(defaultValues);
    expect(body.type).toBe("AGENT_NON_IATA");
    expect(body.creditPeriod).toBe("MONTHLY");
    expect(body.serviceTaxApplicable).toBe(true);
    expect(body.nonCompany).toBe(false);
    expect(body.cruiseSellingAgent).toBe(false);
    expect(body.agentActivity).toBeUndefined();
  });

  it("builds a CREATE payload with trimmed values", () => {
    const payload = prepareDebtorCreationPayload({
      ...defaultValues,
      name: "  Sky Travels  ",
      agentActivity: "BOTH",
      paxHandling: "AIRLINE_WISE",
      creditDay: "15",
      telephoneResidence: "022 1234",
      bankName: "HDFC Bank",
      bankAccountNo: "50100123",
    });
    expect(payload.operation).toBe("CREATE");
    expect(payload.data).toMatchObject({
      name: "Sky Travels",
      agentActivity: "BOTH",
      paxHandling: "AIRLINE_WISE",
      creditDay: "15",
      telephoneResidence: "022 1234",
      bankName: "HDFC Bank",
      bankAccountNo: "50100123",
    });
    expect(payload.data.bankBranch).toBeUndefined();
    expect(JSON.parse(JSON.stringify(payload))).toEqual(payload);
  });
});
