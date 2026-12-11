import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/stockTransferToIataAgentConstants";
import type { StockTransferToIataAgentFormValues, StockTransferToIataAgentLookups } from "../types/stockTransferToIataAgent.types";

type Props = {
  form: UseFormReturn<StockTransferToIataAgentFormValues>;
  lookups: StockTransferToIataAgentLookups;
  disabled?: boolean;
  onValidSubmit: (values: StockTransferToIataAgentFormValues) => void;
};

// Stock transfer to IATA agent cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function StockTransferToIataAgentForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="transferDate" label="Transfer date" type="date" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="prefix" label="Prefix" />
        <FormField control={control} name="seriesFrom" label="Series from" type="number" />
        <FormField control={control} name="seriesTo" label="Series to" type="number" />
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
