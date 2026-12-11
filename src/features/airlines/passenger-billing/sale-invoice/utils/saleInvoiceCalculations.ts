import { sumAmounts } from "@/shared/utils";
import type { SaleInvoiceFormValues, SaleInvoiceTotals } from "../types/saleInvoice.types";

type AmountFields = Pick<
  SaleInvoiceFormValues,
  "fareCommissionable" | "nonCommissionableFare" | "taxes" | "airlineGst" | "handling"
>;

// Total = Fare commissionable + Non commissionable fare + Taxes + Airline GST
// Net value = Total + Handling
// Paise (BigInt) madhe mojto, mhanje 0.1 + 0.2 sarkhya chuka nahit (doc section 10, rule 9).
export function calculateSaleInvoiceTotals(values: Partial<AmountFields>): SaleInvoiceTotals {
  const total = sumAmounts([values.fareCommissionable, values.nonCommissionableFare, values.taxes, values.airlineGst]);
  const netValue = sumAmounts([total, values.handling]);
  return { total, netValue };
}
