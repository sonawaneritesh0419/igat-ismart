import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/adviceToHoConstants";
import type { AdviceToHoFormValues, AdviceToHoLookups } from "../types/adviceToHo.types";

type Props = {
  form: UseFormReturn<AdviceToHoFormValues>;
  lookups: AdviceToHoLookups;
  disabled?: boolean;
  onValidSubmit: (values: AdviceToHoFormValues) => void;
};

// Advice to HO cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function AdviceToHoForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField
          control={control} name="agent" label="Agent"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
      </FormSection>
    </MasterForm>
  );
}
