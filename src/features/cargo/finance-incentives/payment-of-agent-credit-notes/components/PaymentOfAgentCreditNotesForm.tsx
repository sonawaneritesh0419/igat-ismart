import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, SORT_BY_OPTIONS } from "../constants/paymentOfAgentCreditNotesConstants";
import type { PaymentOfAgentCreditNotesFormValues } from "../types/paymentOfAgentCreditNotes.types";

type Props = {
  form: UseFormReturn<PaymentOfAgentCreditNotesFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: PaymentOfAgentCreditNotesFormValues) => void;
};

// Payment of agent credit notes cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function PaymentOfAgentCreditNotesForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="sortBy" label="Sort by" type="select" options={SORT_BY_OPTIONS} />
      </FormSection>
    </MasterForm>
  );
}
