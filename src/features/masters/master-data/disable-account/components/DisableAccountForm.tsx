import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm, ReadOnlyField } from "@/shared/components/common";
import { FORM_ID } from "../constants/disableAccountConstants";
import type { DisableAccountFormValues, DisableAccountLookups } from "../types/disableAccount.types";

type Props = {
  form: UseFormReturn<DisableAccountFormValues>;
  lookups: DisableAccountLookups;
  // true after "Get details": unlocks the Account status checkbox
  detailsLoaded: boolean;
  disabled?: boolean;
  onValidSubmit: (values: DisableAccountFormValues) => void;
};

// Disable account form. Order follows the old system screen:
// Debtor (+ code), then account details, then Account status and SEZ.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function DisableAccountForm({ form, lookups, detailsLoaded, disabled, onValidSubmit }: Props) {
  const { control } = form;
  // The box under the debtor dropdown shows the selected debtor code
  const debtorCode = useWatch({ control, name: "debtor" });

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Debtor">
        <FormField
          control={control} name="debtor" label="Debtor"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <ReadOnlyField label="Debtor code" value={debtorCode} />
      </FormSection>

      <FormSection title="Account details">
        <FormField control={control} name="pan" label="PAN no." />
        <FormField control={control} name="location" label="Location" />
        <FormField control={control} name="gstin" label="GSTIN" />
        <FormField control={control} name="address" label="Address" />
        <FormField control={control} name="addressLine2" label="Address line 2" />
        <FormField control={control} name="city" label="City" />
        <FormField control={control} name="pincode" label="Pin code" />
        <FormField control={control} name="cokCode" label="COK code" />
        <FormField control={control} name="ccjCode" label="CCJ code" />
        <FormField control={control} name="bomCode" label="BOM code" />
        <FormField control={control} name="trvCode" label="TRV code" />
      </FormSection>

      <FormSection title="Status">
        {/* <FormField control={control} name="accountDisabled" label="Account status" type="checkbox" disabled={!detailsLoaded} /> */}
        <FormField control={control} name="accountDisabled" label="Account status" type="checkbox"  />
        <FormField control={control} name="sez" label="SEZ" type="checkbox" />
        {/* Red hint as in the old screen (the shared checkbox field has no description line) */}
        <p className="col-span-full text-xs text-destructive">
          {detailsLoaded ? "Click checkbox to change the account status" : "Click Get details first, then change the account status"}
        </p>
      </FormSection>
    </MasterForm>
  );
}
