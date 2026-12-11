import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/importAwbConstants";
import type { ImportAwbFormValues, ImportAwbLookups } from "../types/importAwb.types";

type Props = {
  form: UseFormReturn<ImportAwbFormValues>;
  lookups: ImportAwbLookups;
  disabled?: boolean;
  onValidSubmit: (values: ImportAwbFormValues) => void;
};

// Import AWB cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function ImportAwbForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Manifest">
        <FormField control={control} name="manifestNumber" label="Manifest number" />
        <FormField control={control} name="totalAwbs" label="Total AWBs" type="number" />
        <FormField control={control} name="remainingAwbs" label="Remaining AWBs" type="number" />
      </FormSection>
      <FormSection title="AWB details">
        <FormField control={control} name="awbNumber" label="AWB number" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField
          control={control} name="agent" label="Agent"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="consignee" label="Consignee" />
        <FormField control={control} name="address" label="Address" type="textarea" wide />
        <FormField control={control} name="city" label="City" />
        <FormField control={control} name="gstin" label="GSTIN" />
        <FormField control={control} name="origin" label="Origin" />
        <FormField control={control} name="arrivalFlight" label="Arrival flight" />
        <FormField control={control} name="arrivalDate" label="Arrival date" type="date" />
        <FormField control={control} name="notify" label="Notify" />
        <FormField control={control} name="contents" label="Contents" />
        <FormField control={control} name="pieces" label="Pieces" type="number" />
        <FormField control={control} name="weight" label="Weight" type="number" />
        <FormField control={control} name="description" label="Description" type="textarea" wide />
      </FormSection>
    </MasterForm>
  );
}
