import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/stockTransferToLocationConstants";
import type { StockTransferToLocationFormValues, StockTransferToLocationLookups } from "../types/stockTransferToLocation.types";

type Props = {
  form: UseFormReturn<StockTransferToLocationFormValues>;
  lookups: StockTransferToLocationLookups;
  disabled?: boolean;
  onValidSubmit: (values: StockTransferToLocationFormValues) => void;
};

// Stock transfer to location cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function StockTransferToLocationForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="transferDate" label="Transfer date" type="date" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="prefix" label="Prefix" />
        <FormField control={control} name="seriesFrom" label="Series from" type="number" />
        <FormField control={control} name="seriesTo" label="Series to" type="number" />
        <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
      </FormSection>
    </MasterForm>
  );
}
