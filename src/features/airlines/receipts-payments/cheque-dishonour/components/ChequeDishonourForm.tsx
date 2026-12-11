import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/chequeDishonourConstants";
import type { ChequeDishonourFormValues, ChequeDishonourLookups } from "../types/chequeDishonour.types";

type Props = {
  form: UseFormReturn<ChequeDishonourFormValues>;
  lookups: ChequeDishonourLookups;
  disabled?: boolean;
  onValidSubmit: (values: ChequeDishonourFormValues) => void;
};

// Cheque dishonour cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function ChequeDishonourForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher number" value="Generated on save" />
        <FormField control={control} name="chequeNumber" label="Cheque number" />
        <FormField control={control} name="bankReceiptNumber" label="Bank receipt number" />
        <FormField control={control} name="bankReceiptDate" label="Bank receipt date" type="date" />
        <FormField control={control} name="chequeDate" label="Cheque date" type="date" />
        <FormField control={control} name="drawnOn" label="Drawn on" type="select" options={lookups.banks.options} loading={lookups.banks.loading} />
        <FormField
          control={control} name="debtor" label="Debtor"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="payInSlipBatch" label="Pay-in slip batch" />
        <FormField control={control} name="amount" label="Amount" type="amount" />
        <FormField control={control} name="bankCharges" label="Bank charges" type="amount" />
        <FormField control={control} name="gst" label="GST" type="amount" />
      </FormSection>
    </TransactionForm>
  );
}
