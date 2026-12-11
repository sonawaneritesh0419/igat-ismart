import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/zoneEntryConstants";
import type { ZoneEntryFormValues, ZoneEntryLookups } from "../types/zoneEntry.types";

type Props = {
  form: UseFormReturn<ZoneEntryFormValues>;
  lookups: ZoneEntryLookups;
  disabled?: boolean;
  onValidSubmit: (values: ZoneEntryFormValues) => void;
};

// Zone entry cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function ZoneEntryForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Zone details">
        <FormField control={control} name="zone" label="Zone" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="tourCode" label="Tour code" />
      </FormSection>
      <FormSection title="Cities">
        <FormField control={control} name="cityCodes" label="City codes" type="textarea" wide />
      </FormSection>
    </MasterForm>
  );
}
