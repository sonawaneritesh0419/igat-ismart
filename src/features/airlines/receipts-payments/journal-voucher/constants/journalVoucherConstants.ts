import { pageMetaFromRoute } from "@/shared/components/common";
import { todayApiDate } from "@/shared/utils";
import type { JournalVoucherFormValues } from "../types/journalVoucher.types";

export const ROUTE_ID = "airlines.journal-voucher";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "journal-voucher-form";

export const defaultValues: JournalVoucherFormValues = {
  voucherDate: todayApiDate(),
  particulars: "",
  debitAccount: "",
  creditAccount: "",
  amount: "",
  costCentre: "",
};
