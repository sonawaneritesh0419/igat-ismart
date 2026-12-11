import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, ADJUSTMENT_TYPE_OPTIONS, DOCUMENT_TYPE_OPTIONS } from "../constants/subsequentKnockOffConstants";
import type { SubsequentKnockOffFormValues, SubsequentKnockOffLookups } from "../types/subsequentKnockOff.types";

type Props = {
  form: UseFormReturn<SubsequentKnockOffFormValues>;
  lookups: SubsequentKnockOffLookups;
  disabled?: boolean;
  onValidSubmit: (values: SubsequentKnockOffFormValues) => void;
};

// Subsequent knock off cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function SubsequentKnockOffForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField
          control={control} name="agent" label="Agent"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="adjustmentType" label="Adjustment type" type="select" options={ADJUSTMENT_TYPE_OPTIONS} />
        <FormField control={control} name="documentType" label="Document type" type="select" options={DOCUMENT_TYPE_OPTIONS} />
        <FormField control={control} name="documentNumber" label="Document number" />
      </FormSection>
    </MasterForm>
  );
}
