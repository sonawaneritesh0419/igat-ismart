import type { Control } from "react-hook-form";
import { FormField, FormSection, type FieldOptionInput } from "@/shared/components/common";
import { CLASSIFICATION_OPTIONS } from "../constants/saleInvoiceDefaults";
import type { SaleInvoiceFormValues } from "../types/saleInvoice.types";

export type DebtorLookup = {
  options: FieldOptionInput[];
  loading: boolean;
  onSearch: (text: string) => void;
  valueLabel?: string;
  disabled: boolean;
};

type Props = { control: Control<SaleInvoiceFormValues>; debtors: DebtorLookup };

// Debtor (party) chi mahiti: classification -> debtor search, Booked by, Remarks
export function PassengerDetails({ control, debtors }: Props) {
  return (
    <FormSection title="Debtor details">
      <FormField
        control={control}
        name="debtorClassification"
        label="Debtor classification"
        type="select"
        options={CLASSIFICATION_OPTIONS}
      />
      <FormField
        control={control}
        name="debtorCode"
        label="Debtor"
        type="lookup"
        options={debtors.options}
        loading={debtors.loading}
        onSearch={debtors.onSearch}
        valueLabel={debtors.valueLabel}
        disabled={debtors.disabled}
        placeholder={debtors.disabled ? "Choose the classification first" : "Search by name or code"}
      />
      <FormField control={control} name="bookedBy" label="Booked by" placeholder="Optional" />
      <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
    </FormSection>
  );
}
