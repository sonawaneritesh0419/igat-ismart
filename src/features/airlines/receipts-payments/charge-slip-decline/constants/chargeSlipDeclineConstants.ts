import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { ChargeSlipDeclineFormValues } from "../types/chargeSlipDecline.types";

export const ROUTE_ID = "airlines.charge-slip-decline";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "charge-slip-decline-form";

// Type dropdown (old screen shows "Amex"; full list to be confirmed by the client)
export const TYPE_OPTIONS = [
  { value: "AMEX", label: "Amex" },
  { value: "VISA", label: "Visa" },
  { value: "MASTER", label: "Master" },
  { value: "DINERS", label: "Diners" },
];

export const defaultValues: ChargeSlipDeclineFormValues = {
  voucherDate: todayApiDate(),
  chargeSlipNumber: "",
  type: "AMEX",
  validUpto: "",
  debtor: "",
  cardReferenceMasked: "",
  approvalCode: "",
  approvalTakenBy: "",
  amount: "",
};

// Fields filled by "Get details" (other keys from the server are ignored)
export const DETAIL_KEYS = ["validUpto", "debtor", "cardReferenceMasked", "approvalCode", "approvalTakenBy", "amount"] as const;
