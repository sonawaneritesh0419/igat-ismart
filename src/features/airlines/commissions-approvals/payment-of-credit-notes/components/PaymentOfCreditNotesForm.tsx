import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, SORT_BY_OPTIONS } from "../constants/paymentOfCreditNotesConstants";
import type { PaymentOfCreditNotesFormValues, PaymentOfCreditNotesLookups } from "../types/paymentOfCreditNotes.types";

type Props = {
  form: UseFormReturn<PaymentOfCreditNotesFormValues>;
  lookups: PaymentOfCreditNotesLookups;
  disabled?: boolean;
  onValidSubmit: (values: PaymentOfCreditNotesFormValues) => void;
};

// Payment of credit notes cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function PaymentOfCreditNotesForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="sortBy" label="Sort by" type="select" options={SORT_BY_OPTIONS} />
        <FormField control={control} name="bankAccount" label="Bank account" type="select" options={lookups.banks.options} loading={lookups.banks.loading} />
      </FormSection>
    </MasterForm>
  );
}
