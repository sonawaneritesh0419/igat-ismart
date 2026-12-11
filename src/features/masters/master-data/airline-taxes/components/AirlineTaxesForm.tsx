import type { UseFormReturn } from "react-hook-form";
import { EditableDataGrid, FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, emptyLine, gridColumns } from "../constants/airlineTaxesConstants";
import type { AirlineTaxesFormValues, AirlineTaxesLookups } from "../types/airlineTaxes.types";

type Props = {
  form: UseFormReturn<AirlineTaxesFormValues>;
  lookups: AirlineTaxesLookups;
  disabled?: boolean;
  onValidSubmit: (values: AirlineTaxesFormValues) => void;
};

// Airline taxes cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function AirlineTaxesForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
      </FormSection>
      <FormSection title="Taxes" grid={false}>
        <EditableDataGrid control={control} name="lines" columns={gridColumns} emptyRow={emptyLine} disabled={disabled} />
      </FormSection>
    </MasterForm>
  );
}
