import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORTNIGHT_OPTIONS, MONTH_OPTIONS } from "@/features/airlines/shared/constants/periodOptions";
import { ALL_AIRLINES, FORM_ID } from "../constants/psrFinalizationConstants";
import type { PsrFinalizationFormValues, PsrFinalizationLookups } from "../types/psrFinalization.types";

type Props = {
  form: UseFormReturn<PsrFinalizationFormValues>;
  lookups: PsrFinalizationLookups;
  disabled?: boolean;
  onValidSubmit: (values: PsrFinalizationFormValues) => void;
};

// PSR finalization form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function PsrFinalizationForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="PSR finalization (block invoices to be void)">
        <FormField control={control} name="airline" label="Airline" type="select" options={[ALL_AIRLINES, ...lookups.airlines.options]} loading={lookups.airlines.loading} />
        <FormField control={control} name="fortnight" label="Fortnight" type="select" options={FORTNIGHT_OPTIONS} />
        <FormField control={control} name="month" label="Month" type="select" options={MONTH_OPTIONS} placeholder="Select month" />
      </FormSection>
    </MasterForm>
  );
}
