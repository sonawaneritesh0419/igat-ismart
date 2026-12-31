import { pageMetaFromRoute } from "@/shared/components/common";
import type { ReprintFilters } from "../types/reprint.types";

export const ROUTE_ID = "airlines.reprint";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Choose the filters and press Show.");

// Select document (the list on the old screen)
export const DOCUMENT_TYPE_OPTIONS = [
  { value: "AIRLINES_INVOICE", label: "Airlines invoice" },
  { value: "AIRLINES_INVOICE_DUPLICATE", label: "Airlines invoice (duplicate)" },
  { value: "AIRLINES_INVOICE_GROUP", label: "Airlines invoice (group)" },
  { value: "PAY_IN_SLIP_CHEQUE", label: "Pay-in slip - cheque" },
  { value: "PAY_IN_SLIP_CASH", label: "Pay-in slip - cash" },
  { value: "AIRLINES_CREDIT_NOTE", label: "Airlines credit note" },
  { value: "CASH_PAYMENT", label: "Cash payment" },
  { value: "CASH_RECEIPT", label: "Cash receipt" },
  { value: "BANK_RECEIPT", label: "Bank receipt" },
  { value: "CHARGE_SLIP", label: "Charge slip" },
  { value: "INDIGO_CHARGE_SLIP", label: "Indigo charge slip" },
  { value: "IMPREST", label: "Imprest" },
  { value: "MCO_CREDIT_NOTE", label: "MCO credit note" },
  { value: "FINANCIAL_CREDIT_NOTE", label: "Financial credit note" },
  { value: "BAHRAIN", label: "Bahrain" },
  { value: "VOID_CASH_RECEIPT", label: "Void cash receipt" },
  { value: "VOID_BANK_RECEIPT", label: "Void bank receipt" },
  { value: "VOID_AIRLINES_INVOICE", label: "Void airlines invoice" },
  { value: "VOID_AIRLINES_CREDIT_NOTE", label: "Void airlines credit note" },
  { value: "VOID_MCO_CREDIT_NOTE", label: "Void MCO credit note" },
  { value: "BAHRAIN_RECEIPT", label: "Bahrain receipt" },
  { value: "ALPINE_RECEIPT", label: "Alpine receipt" },
  { value: "JETSTAR_RECEIPT", label: "Jetstar receipt" },
  { value: "HERTZ_BILL_OF_SUPPLY", label: "Hertz bill of supply" },
  { value: "HERTZ_INTERGLOBE_INVOICE", label: "Hertz Interglobe invoice" },
  { value: "BANK_RECEIPT_TDS", label: "Bank receipt TDS" },
  { value: "MANTA_AIRLINE_INVOICE", label: "Manta airline invoice" },
];

// Type dropdown (empty on the old screen; values to be confirmed by the client)
export const TYPE_OPTIONS = [
  { value: "ORIGINAL", label: "Original" },
  { value: "DUPLICATE", label: "Duplicate" },
];

export const defaultFilters: ReprintFilters = {
  documentType: "AIRLINES_INVOICE",
  documentNumber: "",
  type: "",
};
