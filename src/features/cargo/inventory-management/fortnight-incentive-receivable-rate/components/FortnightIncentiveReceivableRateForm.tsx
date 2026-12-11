import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, FORTNIGHT_OPTIONS, MONTH_OPTIONS } from "../constants/fortnightIncentiveReceivableRateConstants";
import type { FortnightIncentiveReceivableRateFormValues, FortnightIncentiveReceivableRateLookups } from "../types/fortnightIncentiveReceivableRate.types";

type Props = {
  form: UseFormReturn<FortnightIncentiveReceivableRateFormValues>;
  lookups: FortnightIncentiveReceivableRateLookups;
  disabled?: boolean;
  onValidSubmit: (values: FortnightIncentiveReceivableRateFormValues) => void;
};

// Fortnight incentive receivable rate cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function FortnightIncentiveReceivableRateForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="fortnight" label="Fortnight" type="select" options={FORTNIGHT_OPTIONS} />
        <FormField control={control} name="month" label="Month" type="select" options={MONTH_OPTIONS} />
        <FormField control={control} name="ratePercent" label="Rate %" type="number" />
      </FormSection>
    </MasterForm>
  );
}
