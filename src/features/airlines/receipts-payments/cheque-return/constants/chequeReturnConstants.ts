import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { ChequeReturnFormValues } from "../types/chequeReturn.types";

export const ROUTE_ID = "airlines.cheque-return";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "cheque-return-form";

export const defaultValues: ChequeReturnFormValues = {
  voucherDate: todayApiDate(),
  chequeMicr: "",
  chequeNumber: "",
  bankReceiptNumber: "",
  bankReceiptDate: "",
  chequeDate: "",
  drawnOn: "",
  debtor: "",
  amount: "",
};

// Fields filled by "Get details" (other keys from the server are ignored)
export const DETAIL_KEYS = ["bankReceiptNumber", "bankReceiptDate", "chequeDate", "drawnOn", "debtor", "amount"] as const;
