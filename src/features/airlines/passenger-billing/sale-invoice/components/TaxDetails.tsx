import type { Control } from "react-hook-form";
import { FormField, FormSection } from "@/shared/components/common";
import type { SaleInvoiceFormValues } from "../types/saleInvoice.types";

// Kar (taxes) aani airline GST
export function TaxDetails({ control }: { control: Control<SaleInvoiceFormValues> }) {
  return (
    <FormSection title="Taxes">
      <FormField control={control} name="taxes" label="Taxes" type="amount" />
      <FormField control={control} name="airlineGst" label="Airline GST" type="amount" />
    </FormSection>
  );
}
