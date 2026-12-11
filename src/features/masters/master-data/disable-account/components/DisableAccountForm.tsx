import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, TYPE_OPTIONS } from "../constants/disableAccountConstants";
import type { DisableAccountFormValues, DisableAccountLookups } from "../types/disableAccount.types";

type Props = {
  form: UseFormReturn<DisableAccountFormValues>;
  lookups: DisableAccountLookups;
  disabled?: boolean;
  onValidSubmit: (values: DisableAccountFormValues) => void;
};

// Disable account cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function DisableAccountForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField
          control={control} name="debtor" label="Debtor"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="type" label="Type" type="select" options={TYPE_OPTIONS} />
        <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
        <FormField control={control} name="address" label="Address" type="textarea" wide />
        <FormField control={control} name="city" label="City" />
        <FormField control={control} name="pincode" label="Pincode" />
        <FormField control={control} name="pan" label="PAN" />
        <FormField control={control} name="gstin" label="GSTIN" />
        <FormField control={control} name="accountDisabled" label="Account disabled" type="checkbox" />
      </FormSection>
    </MasterForm>
  );
}
