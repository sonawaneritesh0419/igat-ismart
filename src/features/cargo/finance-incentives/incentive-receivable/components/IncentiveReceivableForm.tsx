import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, DATE_TYPE_OPTIONS } from "../constants/incentiveReceivableConstants";
import type { IncentiveReceivableFormValues, IncentiveReceivableLookups } from "../types/incentiveReceivable.types";

type Props = {
  form: UseFormReturn<IncentiveReceivableFormValues>;
  lookups: IncentiveReceivableLookups;
  disabled?: boolean;
  onValidSubmit: (values: IncentiveReceivableFormValues) => void;
};

// Incentive receivable cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function IncentiveReceivableForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="dateType" label="Date type" type="select" options={DATE_TYPE_OPTIONS} />
        <FormField control={control} name="fromDate" label="From" type="date" />
        <FormField control={control} name="toDate" label="To" type="date" />
      </FormSection>
    </MasterForm>
  );
}
