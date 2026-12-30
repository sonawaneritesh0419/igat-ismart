import type { SearchLookup, SelectLookup } from "@/shared/types";

// Charge slip: form and API types (fields follow the old system screen)

// Form values: text everywhere (amount as decimal text, date as yyyy-MM-dd), checkboxes as true / false
export type ChargeSlipFormValues = {
  voucherDate: string;
  airline: string;
  approvalCode: string;
  approvalTakenBy: string;
  creditCardAccount: string;
  bankApprovalCode: string;
  chargeSlipNumber: string;
  // Card company (Amex ...)
  chargeType: string;
  batchNumber: string;
  // Only the last 4 digits of the card are kept
  cardLastFour: string;
  validUptoMonth: string;
  validUptoYear: string;
  particulars: string;
  remarks: string;
  debitAccount: string;
  creditAccount: string;
  amount: string;
  addressOfWalkIn: boolean;
  knockOff: boolean;
  interBranchKnockOff: boolean;
};

// Body for the backend (generated numbers and on-screen totals are not sent)
export type ChargeSlipRequest = Partial<ChargeSlipFormValues>;

// 201 Created
export type ChargeSlipResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type ChargeSlipPayload = { operation: "CREATE"; data: ChargeSlipRequest };

export type ChargeSlipLookups = { airlines: SelectLookup; employees: SelectLookup; accounts: SearchLookup };
