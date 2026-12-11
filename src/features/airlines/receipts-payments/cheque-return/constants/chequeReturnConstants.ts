import { pageMetaFromRoute } from "@/shared/components/common";
import type { ChequeReturnFormValues } from "../types/chequeReturn.types";

export const ROUTE_ID = "airlines.cheque-return";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "cheque-return-form";

export const defaultValues: ChequeReturnFormValues = {
  voucherDate: "",
  chequeNumber: "",
  bankReceiptNumber: "",
  bankReceiptDate: "",
  chequeDate: "",
  drawnOn: "",
  debtor: "",
  amount: "",
};
