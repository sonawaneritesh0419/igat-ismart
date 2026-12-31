import { describe, expect, it } from "vitest";
import { defaultValues } from "../constants/paymentOfCreditNotesConstants";
import { preparePaymentOfCreditNotesPayload } from "./paymentOfCreditNotesMappers";

describe("payment of credit notes payload", () => {
  it("starts sorted on agent name", () => {
    expect(preparePaymentOfCreditNotesPayload(defaultValues).data).toEqual({ sortBy: "AGENT_NAME" });
  });

  it("adds the bank account and the tagged credit notes", () => {
    const payload = preparePaymentOfCreditNotesPayload({ ...defaultValues, bankAccount: "HDFC" }, ["cn1"]);
    expect(payload).toEqual({ operation: "CREATE", data: { sortBy: "AGENT_NAME", bankAccount: "HDFC", items: ["cn1"] } });
  });
});
