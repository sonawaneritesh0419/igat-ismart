import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { ChargeSlipFormValues } from "../types/chargeSlip.types";

export const ROUTE_ID = "airlines.charge-slip";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "charge-slip-form";

// Charge type dropdown (old screen shows "Amex"; full list to be confirmed by the client)
export const CHARGE_TYPE_OPTIONS = [
  { value: "AMEX", label: "Amex" },
  { value: "VISA", label: "Visa" },
  { value: "MASTER", label: "Master" },
  { value: "DINERS", label: "Diners" },
];

// Valid upto: month and year dropdowns
export const MONTH_OPTIONS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((label, index) => ({
  value: String(index + 1).padStart(2, "0"),
  label,
}));
const THIS_YEAR = new Date().getFullYear();
export const YEAR_OPTIONS = Array.from({ length: 11 }, (_, index) => {
  const year = String(THIS_YEAR + index);
  return { value: year, label: year };
});

// Debit account filled by default on the old screen
export const CREDIT_CARD_CONTROL_ACCOUNT = { value: "TC005", label: "TC005 - Credit Card Control" };

// Old screen fills the batch no. with today's date as ddMMyy (e.g. 291226)
export function defaultBatchNumber(date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(date.getDate())}${pad(date.getMonth() + 1)}${String(date.getFullYear()).slice(-2)}`;
}

export const defaultValues: ChargeSlipFormValues = {
  voucherDate: todayApiDate(),
  airline: "",
  approvalCode: "",
  approvalTakenBy: "",
  creditCardAccount: "",
  bankApprovalCode: "",
  chargeSlipNumber: "",
  chargeType: "AMEX",
  batchNumber: defaultBatchNumber(),
  cardLastFour: "",
  validUptoMonth: "01",
  validUptoYear: String(THIS_YEAR),
  particulars: "",
  remarks: "",
  debitAccount: CREDIT_CARD_CONTROL_ACCOUNT.value,
  creditAccount: "",
  amount: "",
  addressOfWalkIn: false,
  knockOff: false,
  interBranchKnockOff: false,
};
