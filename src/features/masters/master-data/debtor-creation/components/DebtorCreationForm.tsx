import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, AGENT_ACTIVITY_OPTIONS, TYPE_OPTIONS } from "../constants/debtorCreationConstants";
import type { DebtorCreationFormValues, DebtorCreationLookups } from "../types/debtorCreation.types";

type Props = {
  form: UseFormReturn<DebtorCreationFormValues>;
  lookups: DebtorCreationLookups;
  disabled?: boolean;
  onValidSubmit: (values: DebtorCreationFormValues) => void;
};

// Debtor creation cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function DebtorCreationForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Debtor details">
        <FormField control={control} name="type" label="Type" type="select" options={TYPE_OPTIONS} />
        <FormField control={control} name="iataCode" label="IATA code" />
        <FormField control={control} name="groupCode" label="Group code" />
        <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
        <FormField control={control} name="pan" label="PAN" />
        <FormField control={control} name="agentActivity" label="Agent activity" type="select" options={AGENT_ACTIVITY_OPTIONS} />
      </FormSection>
      <FormSection title="Address">
        <FormField control={control} name="name" label="Name" />
        <FormField control={control} name="address" label="Address" type="textarea" wide />
        <FormField control={control} name="city" label="City" />
        <FormField control={control} name="pincode" label="Pincode" />
        <FormField control={control} name="email" label="Email" />
      </FormSection>
      <FormSection title="Contact">
        <FormField control={control} name="contactPerson" label="Contact person" />
        <FormField control={control} name="designation" label="Designation" />
        <FormField control={control} name="telephone" label="Telephone" />
        <FormField control={control} name="mobile" label="Mobile" />
      </FormSection>
      <FormSection title="Accounts">
        <FormField control={control} name="openingBalance" label="Opening balance" type="amount" />
        <FormField control={control} name="creditLimit" label="Credit limit" type="amount" />
        <FormField control={control} name="creditPeriod" label="Credit period" type="number" />
        <FormField control={control} name="handling" label="Handling" type="amount" />
      </FormSection>
    </MasterForm>
  );
}
