import { pageMetaFromRoute } from "@/shared/components/common";
import type { ChargeSlipFormValues } from "../types/chargeSlip.types";

export const ROUTE_ID = "airlines.charge-slip";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "charge-slip-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const CHARGE_TYPE_OPTIONS = [
  { value: "SALE", label: "Sale" },
  { value: "REFUND", label: "Refund" },
];

export const defaultValues: ChargeSlipFormValues = {
  voucherDate: "",
  airline: "",
  approvalTakenBy: "",
  approvalCode: "",
  creditCardAccount: "",
  chargeSlipNumber: "",
  chargeType: "",
  cardReferenceMasked: "",
  particulars: "",
  remarks: "",
  debitAccount: "",
  creditAccount: "",
  amount: "",
};
