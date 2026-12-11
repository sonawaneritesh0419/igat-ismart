import { pageMetaFromRoute } from "@/shared/components/common";
import type { JetstarRefundFormValues } from "../types/jetstarRefund.types";

export const ROUTE_ID = "cab-service.jetstar-refund";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Enter the details and submit. Amounts are rechecked by the server.");

export const FORM_ID = "jetstar-refund-form";

export const defaultValues: JetstarRefundFormValues = {
  invoiceNumber: "",
  voucherDate: "",
  receivedFrom: "",
  pnr: "",
  sector: "",
  particulars: "",
  remarks: "",
  exchangeRate: "",
  fare: "",
  tax: "",
  cancellationCharges: "",
  serviceCharges: "",
  gst: "",
  total: "",
};
