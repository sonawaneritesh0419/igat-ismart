import type { SearchLookup, SelectLookup } from "@/shared/types";

// Charge collection statement: form and API types (fields follow the old system screen)

// One charge slip returned by "Get details" (a row of the table)
export type ChargeSlipStatementLine = {
  id: string;
  chargeSlipNumber: string;
  cardNumber: string;
  validUpto: string;
  agent: string;
  amount: string;
  approvalCode: string;
  approvalTakenBy: string;
};

// Form values (all text)
export type ChargeSlipStatementFormValues = {
  batchNumber: string;
  statementNumber: string;
  creditCardAccount: string;
  airline: string;
};

// Body for the backend: the form values plus the ids of the tagged charge slips
export type ChargeSlipStatementRequest = Partial<ChargeSlipStatementFormValues> & { items?: string[] };

// 201 Created
export type ChargeSlipStatementResponse = { documentNumber: string };

// "Get details" response
export type ChargeSlipStatementDetails = { rows?: ChargeSlipStatementLine[] };

// Complete payload printed after a successful save (ready for the future API)
export type ChargeSlipStatementPayload = { operation: "CREATE"; data: ChargeSlipStatementRequest };

export type ChargeSlipStatementLookups = { airlines: SelectLookup; accounts: SearchLookup };
