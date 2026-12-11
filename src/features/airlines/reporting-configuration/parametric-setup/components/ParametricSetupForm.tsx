import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/parametricSetupConstants";
import type { ParametricSetupFormValues, ParametricSetupLookups } from "../types/parametricSetup.types";

type Props = {
  form: UseFormReturn<ParametricSetupFormValues>;
  lookups: ParametricSetupLookups;
  disabled?: boolean;
  onValidSubmit: (values: ParametricSetupFormValues) => void;
};

// Parametric setup cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function ParametricSetupForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="processCentre" label="Process centre" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
        <FormField control={control} name="accountingCentre" label="Accounting centre" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
        <FormField control={control} name="sunGlCodes" label="SUN GL codes" />
        <FormField control={control} name="bankAccounts" label="Bank accounts" type="multiselect" options={lookups.banks.options} loading={lookups.banks.loading} wide />
        <FormField control={control} name="creditCardCompany" label="Credit card company" />
        <FormField
          control={control} name="expenseAccounts" label="Expense accounts"
          type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
      </FormSection>
    </MasterForm>
  );
}
