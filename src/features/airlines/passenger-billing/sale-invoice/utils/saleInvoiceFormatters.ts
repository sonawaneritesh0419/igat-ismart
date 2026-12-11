import type { SummaryRow } from "@/shared/components/common";
import { CLASSIFICATION_OPTIONS, INVOICE_TYPE_OPTIONS } from "../constants/saleInvoiceDefaults";
import type { SaleInvoiceFormValues, SaleInvoiceTotals } from "../types/saleInvoice.types";

const labelOf = (options: { value: string; label: string }[], value: string) =>
  options.find((option) => option.value === value)?.label ?? value;

export const formatClassification = (value: string) => labelOf(CLASSIFICATION_OPTIONS, value);
export const formatInvoiceType = (value: string) => labelOf(INVOICE_TYPE_OPTIONS, value);

// FinancialSummary sathi rows (screen aani print doghanna)
export function buildSummaryRows(values: Partial<SaleInvoiceFormValues>, totals: SaleInvoiceTotals): SummaryRow[] {
  return [
    { label: "Fare commissionable", value: values.fareCommissionable || "0" },
    { label: "Non commissionable fare", value: values.nonCommissionableFare || "0" },
    { label: "Taxes", value: values.taxes || "0" },
    { label: "Airline GST", value: values.airlineGst || "0" },
    { label: "Total", value: totals.total, emphasis: true },
    { label: "Handling", value: values.handling || "0" },
    { label: "Net value", value: totals.netValue, emphasis: true },
  ];
}
