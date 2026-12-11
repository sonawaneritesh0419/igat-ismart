import type { SaleInvoiceFormValues } from "../types/saleInvoice.types";
import type { SaleInvoiceSaveRequest } from "../types/saleInvoiceApi.types";

// Form -> backend body. Text trim karto, rikame optional fields pathvat nahi; Total / Net pathvat nahi.
// VALIDATION: Phase 8 pasun client validation band; backend che 422 errors field khali dakhavto.
export function toSaleInvoiceRequest(values: SaleInvoiceFormValues): SaleInvoiceSaveRequest {
  const body: SaleInvoiceSaveRequest = {
    invoiceDate: values.invoiceDate,
    invoiceType: values.invoiceType,
    costCentre: values.costCentre,
    debtorClassification: values.debtorClassification,
    debtorCode: values.debtorCode,
    fareCommissionable: values.fareCommissionable.trim(),
  };
  const optional = ["bookedBy", "remarks", "nonCommissionableFare", "handling", "taxes", "airlineGst"] as const;
  for (const key of optional) {
    const value = values[key].trim();
    if (value !== "") body[key] = value;
  }
  return body;
}
