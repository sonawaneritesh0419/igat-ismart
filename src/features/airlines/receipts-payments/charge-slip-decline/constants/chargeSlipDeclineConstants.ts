import { pageMetaFromRoute } from "@/shared/components/common";
import type { ChargeSlipDeclineFormValues } from "../types/chargeSlipDecline.types";

export const ROUTE_ID = "airlines.charge-slip-decline";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "charge-slip-decline-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const TYPE_OPTIONS = [
  { value: "SALE", label: "Sale" },
  { value: "REFUND", label: "Refund" },
];

export const defaultValues: ChargeSlipDeclineFormValues = {
  voucherDate: "",
  chargeSlipNumber: "",
  type: "",
  debtor: "",
  cardReferenceMasked: "",
  approvalCode: "",
  amount: "",
};
