import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/stockSurrenderToAirlineConstants";
import type { StockSurrenderToAirlineFormValues, StockSurrenderToAirlineLookups } from "../types/stockSurrenderToAirline.types";

type Props = {
  form: UseFormReturn<StockSurrenderToAirlineFormValues>;
  lookups: StockSurrenderToAirlineLookups;
  disabled?: boolean;
  onValidSubmit: (values: StockSurrenderToAirlineFormValues) => void;
};

// Stock surrender to airline cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function StockSurrenderToAirlineForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="surrenderDate" label="Surrender date" type="date" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="prefix" label="Prefix" />
        <FormField control={control} name="seriesFrom" label="Series from" type="number" />
        <FormField control={control} name="seriesTo" label="Series to" type="number" />
      </FormSection>
    </MasterForm>
  );
}
