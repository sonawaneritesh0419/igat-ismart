import { pageMetaFromRoute } from "@/shared/components/common";
import type { SaleInvoiceFormValues } from "../types/saleInvoice.types";

export const ROUTE_ID = "airlines.sale-invoice";
export const TICKET_DETAILS_ROUTE_ID = "airlines.ticket-details";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Raise a sale invoice for a debtor. Totals are rechecked by the server.");

export const FORM_ID = "sale-invoice-form";
export const FILTER_FORM_ID = "sale-invoice-filter-form";

export const CLASSIFICATION_OPTIONS = [
  { value: "AGENT", label: "Agent" },
  { value: "CORPORATE", label: "Corporate" },
  { value: "WALKIN", label: "Walk-in" },
];

export const INVOICE_TYPE_OPTIONS = [
  { value: "DOMESTIC", label: "Domestic" },
  { value: "INTERNATIONAL", label: "International" },
];

export const defaultValues: SaleInvoiceFormValues = {
  invoiceDate: "",
  invoiceType: "",
  costCentre: "",
  debtorClassification: "",
  debtorCode: "",
  bookedBy: "",
  remarks: "",
  fareCommissionable: "",
  nonCommissionableFare: "",
  handling: "",
  taxes: "",
  airlineGst: "",
};
