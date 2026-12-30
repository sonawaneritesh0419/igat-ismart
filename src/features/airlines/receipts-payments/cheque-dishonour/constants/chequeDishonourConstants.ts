import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { ChequeDishonourFormValues } from "../types/chequeDishonour.types";

export const ROUTE_ID = "airlines.cheque-dishonour";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "cheque-dishonour-form";

export const defaultValues: ChequeDishonourFormValues = {
  voucherDate: todayApiDate(),
  chequeMicr: "",
  chequeNumber: "",
  bankReceiptNumber: "",
  bankReceiptDate: "",
  chequeDate: "",
  drawnOn: "",
  debtor: "",
  payInSlipBatch: "",
  amount: "",
  bankCharges: "0",
  igst: "0",
  cgst: "0",
  sgst: "0",
};

// Fields filled by "Get details" (other keys from the server are ignored)
export const DETAIL_KEYS = ["bankReceiptNumber", "bankReceiptDate", "chequeDate", "drawnOn", "debtor", "payInSlipBatch", "amount", "bankCharges", "igst", "cgst", "sgst"] as const;
