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

// Payment of credit notes form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function PaymentOfCreditNotesForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Payment of credit notes">
        <FormField control={control} name="sortBy" label="Sort on" type="select" options={SORT_BY_OPTIONS} />
        <FormField control={control} name="bankAccount" label="Bank account" type="select" options={lookups.banks.options} loading={lookups.banks.loading} />
      </FormSection>
    </MasterForm>
  );
}
