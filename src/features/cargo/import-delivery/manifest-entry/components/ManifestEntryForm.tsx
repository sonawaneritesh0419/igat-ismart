import { useWatch, type UseFormReturn } from "react-hook-form";
import { EditableDataGrid, FormField, FormSection, MasterForm, ReadOnlyField } from "@/shared/components/common";
import { FORM_ID, emptyLine, gridColumns } from "../constants/manifestEntryConstants";
import type { ManifestEntryFormValues } from "../types/manifestEntry.types";
import { calculateManifestEntry } from "../utils/manifestEntryHelpers";

type Props = {
  form: UseFormReturn<ManifestEntryFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: ManifestEntryFormValues) => void;
};

// Manifest entry cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function ManifestEntryForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateManifestEntry(useWatch({ control }));

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="flightNumber" label="Flight number" />
        <FormField control={control} name="flightDate" label="Flight date" type="date" />
        <ReadOnlyField label="Number of AWBs" value={totals.numberOfAwbs} description="Calculated on screen" />
      </FormSection>
      <FormSection title="AWBs on this manifest (Proposed)" grid={false}>
        <EditableDataGrid control={control} name="lines" columns={gridColumns} emptyRow={emptyLine} disabled={disabled} />
      </FormSection>
    </MasterForm>
  );
}
