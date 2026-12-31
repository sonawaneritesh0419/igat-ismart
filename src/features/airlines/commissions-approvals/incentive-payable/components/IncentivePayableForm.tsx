import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { DATE_TYPE_OPTIONS, FORM_ID, INCENTIVE_NOTE } from "../constants/incentivePayableConstants";
import type { IncentivePayableFormValues, IncentivePayableLookups } from "../types/incentivePayable.types";

type Props = {
  form: UseFormReturn<IncentivePayableFormValues>;
  lookups: IncentivePayableLookups;
  disabled?: boolean;
  onValidSubmit: (values: IncentivePayableFormValues) => void;
};

// Incentive payable form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function IncentivePayableForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Incentive payable">
        <FormField
          control={control} name="agent" label="Agent" type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="dateType" label="Type of date" type="radio" options={DATE_TYPE_OPTIONS} />
        <FormField control={control} name="fromDate" label="From" type="date" />
        <FormField control={control} name="toDate" label="To" type="date" />
        <p className="col-span-full text-xs font-medium text-destructive">{INCENTIVE_NOTE}</p>
      </FormSection>
    </MasterForm>
  );
}
