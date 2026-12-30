import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { BankReceiptFormValues } from "../types/bankReceipt.types";

export const ROUTE_ID = "airlines.bank-receipt";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "bank-receipt-form";

// Type radio (old screen: Sale selected)
export const RECEIPT_TYPE_OPTIONS = [
  { value: "SALE", label: "Sale" },
  { value: "CREDIT_CARD_COMPANY", label: "Payment from credit card co." },
  { value: "WIRE_TRANSFER", label: "Wire trans" },
];

// Instrument type dropdown (old screen shows "Cheque"; full list to be confirmed by the client)
export const INSTRUMENT_TYPE_OPTIONS = [
  { value: "CHEQUE", label: "Cheque" },
  { value: "DEMAND_DRAFT", label: "Demand draft" },
  { value: "NEFT_RTGS", label: "NEFT / RTGS" },
];

export const CLEARING_TYPE_OPTIONS = [
  { value: "LOCAL", label: "Local" },
  { value: "OUTSTATION", label: "Outstation" },
];

// Debit account filled by default on the old screen
export const CHEQUES_IN_HAND_ACCOUNT = { value: "152102", label: "152102 - Cheques in hand" };

export const defaultValues: BankReceiptFormValues = {
  voucherDate: todayApiDate(),
  airline: "",
  receiptType: "SALE",
  batchNumber: "",
  particulars: "",
  remarks: "",
  instrumentType: "CHEQUE",
  instrumentNumber: "",
  chequeMicr: "",
  chequeDate: "",
  drawnOn: "",
  clearingType: "LOCAL",
  debitAccount: CHEQUES_IN_HAND_ACCOUNT.value,
  creditAccount: "",
  amount: "",
  adjustAmount: "",
  bankCharges: "",
  description: "",
  address: false,
  knockOff: false,
  interBranchKnockOff: false,
  chargeSlipKnockOff: false,
};
