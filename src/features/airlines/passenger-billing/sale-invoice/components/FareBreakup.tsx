import type { Control } from "react-hook-form";
import { FormField, FormSection } from "@/shared/components/common";
import type { SaleInvoiceFormValues } from "../types/saleInvoice.types";

// Fare chi rakkam (decimal text, 2 decimals)
export function FareBreakup({ control }: { control: Control<SaleInvoiceFormValues> }) {
  return (
    <FormSection title="Fare">
      <FormField control={control} name="fareCommissionable" label="Fare commissionable" type="amount" />
      <FormField control={control} name="nonCommissionableFare" label="Non commissionable fare" type="amount" />
      <FormField control={control} name="handling" label="Handling" type="amount" description="Added after Total" />
    </FormSection>
  );
}
