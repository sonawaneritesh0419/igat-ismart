import { pageMetaFromRoute } from "@/shared/components/common";
import type { PayInSlipFormValues } from "../types/payInSlip.types";

export const ROUTE_ID = "airlines.pay-in-slip";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "pay-in-slip-form";

// Deposit radio (old screen: Cash selected)
export const DEPOSIT_TYPE_OPTIONS = [
  { value: "CASH", label: "Cash" },
  { value: "CHEQUE", label: "Cheques" },
];

// Old screen shows "Cheque"; full list to be confirmed by the client
export const DOCUMENT_TYPE_OPTIONS = [
  { value: "CHEQUE", label: "Cheque" },
  { value: "DEMAND_DRAFT", label: "Demand draft" },
];

export const CLEARING_TYPE_OPTIONS = [
  { value: "LOCAL", label: "Local" },
  { value: "OUTSTATION", label: "Outstation" },
];

export const defaultValues: PayInSlipFormValues = {
  batchNumber: "",
  depositType: "CASH",
  documentType: "CHEQUE",
  clearingType: "LOCAL",
  bank: "",
  amount: "",
  denominations: {},
};
