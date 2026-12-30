import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/chargeSlipStatementConstants";
import type { ChargeSlipStatementFormValues, ChargeSlipStatementLookups } from "../types/chargeSlipStatement.types";

type Props = {
  form: UseFormReturn<ChargeSlipStatementFormValues>;
  lookups: ChargeSlipStatementLookups;
  disabled?: boolean;
  onValidSubmit: (values: ChargeSlipStatementFormValues) => void;
};

// Charge collection statement filters. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function ChargeSlipStatementForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Charge collection statement">
        <FormField control={control} name="batchNumber" label="Batch no." />
        <FormField control={control} name="statementNumber" label="Statement no." />
        <FormField
          control={control} name="creditCardAccount" label="Credit card account" type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
      </FormSection>
    </MasterForm>
  );
}
