import type { UseFormReturn } from "react-hook-form";
import { EditableDataGrid, FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, emptyLine, gridColumns } from "../constants/dealEntryConstants";
import type { DealEntryFormValues, DealEntryLookups } from "../types/dealEntry.types";

type Props = {
  form: UseFormReturn<DealEntryFormValues>;
  lookups: DealEntryLookups;
  disabled?: boolean;
  onValidSubmit: (values: DealEntryFormValues) => void;
};

// Deal entry cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function DealEntryForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="tourCode" label="Tour code" />
        <FormField control={control} name="fareBasis" label="Fare basis" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="validityFrom" label="Validity from" type="date" />
        <FormField control={control} name="validityTo" label="Validity to" type="date" />
        <FormField
          control={control} name="agent" label="Agent"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
      </FormSection>
      <FormSection title="Deal lines" grid={false}>
        <EditableDataGrid control={control} name="lines" columns={gridColumns} emptyRow={emptyLine} disabled={disabled} />
      </FormSection>
    </MasterForm>
  );
}
