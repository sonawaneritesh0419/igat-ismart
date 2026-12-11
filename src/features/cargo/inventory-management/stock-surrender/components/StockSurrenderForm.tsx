import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/stockSurrenderConstants";
import type { StockSurrenderFormValues, StockSurrenderLookups } from "../types/stockSurrender.types";

type Props = {
  form: UseFormReturn<StockSurrenderFormValues>;
  lookups: StockSurrenderLookups;
  disabled?: boolean;
  onValidSubmit: (values: StockSurrenderFormValues) => void;
};

// Stock surrender cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function StockSurrenderForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField
          control={control} name="agentOrLocation" label="Agent or location"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="surrenderDate" label="Surrender date" type="date" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="prefix" label="Prefix" />
        <FormField control={control} name="seriesFrom" label="Series from" type="number" />
        <FormField control={control} name="seriesTo" label="Series to" type="number" />
      </FormSection>
    </MasterForm>
  );
}
