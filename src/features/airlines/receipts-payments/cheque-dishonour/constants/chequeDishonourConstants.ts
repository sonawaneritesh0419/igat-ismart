import { pageMetaFromRoute } from "@/shared/components/common";
import type { ChequeDishonourFormValues } from "../types/chequeDishonour.types";

export const ROUTE_ID = "airlines.cheque-dishonour";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "cheque-dishonour-form";

export const defaultValues: ChequeDishonourFormValues = {
  voucherDate: "",
  chequeNumber: "",
  bankReceiptNumber: "",
  bankReceiptDate: "",
  chequeDate: "",
  drawnOn: "",
  debtor: "",
  payInSlipBatch: "",
  amount: "",
  bankCharges: "",
  gst: "",
};
