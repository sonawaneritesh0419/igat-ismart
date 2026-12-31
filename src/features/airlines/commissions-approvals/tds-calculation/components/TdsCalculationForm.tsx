import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORTNIGHT_OPTIONS, MONTH_OPTIONS } from "@/features/airlines/shared/constants/periodOptions";
import { FORM_ID } from "../constants/tdsCalculationConstants";
import type { TdsCalculationFormValues, TdsCalculationLookups } from "../types/tdsCalculation.types";

type Props = {
  form: UseFormReturn<TdsCalculationFormValues>;
  lookups: TdsCalculationLookups;
  disabled?: boolean;
  onValidSubmit: (values: TdsCalculationFormValues) => void;
};

// TDS calculation form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function TdsCalculationForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="TDS calculation">
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="fortnight" label="Fortnight" type="select" options={FORTNIGHT_OPTIONS} />
        <FormField control={control} name="month" label="Month" type="select" options={MONTH_OPTIONS} />
      </FormSection>
    </MasterForm>
  );
}
