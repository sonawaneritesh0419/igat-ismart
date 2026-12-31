import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm, ReadOnlyField } from "@/shared/components/common";
import { ADJUSTMENT_TYPE_OPTIONS, DOCUMENT_TYPE_OPTIONS, FORM_ID } from "../constants/subsequentKnockOffConstants";
import type { SubsequentKnockOffFormValues, SubsequentKnockOffLookups } from "../types/subsequentKnockOff.types";

type Props = {
  form: UseFormReturn<SubsequentKnockOffFormValues>;
  lookups: SubsequentKnockOffLookups;
  disabled?: boolean;
  onValidSubmit: (values: SubsequentKnockOffFormValues) => void;
};

// Subsequent knock off form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function SubsequentKnockOffForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  // The box next to the agent dropdown shows the agent code (as on the old screen)
  const agent = useWatch({ control, name: "agent" });

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Subsequent knock off [Airlines]">
        <FormField
          control={control} name="agent" label="Agent" type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <ReadOnlyField label="Agent code" value={agent} />
        <FormField control={control} name="adjustmentType" label="Adjust" type="radio" options={ADJUSTMENT_TYPE_OPTIONS} />
        <FormField control={control} name="documentType" label="Document type" type="select" options={DOCUMENT_TYPE_OPTIONS} />
        <FormField control={control} name="documentNumber" label="Document no." />
      </FormSection>
    </MasterForm>
  );
}
