import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, SHORT_AND_EXCESS_ACCOUNT, WRITE_OFF_OPTIONS } from "../constants/shortAndExcessConstants";
import type { ShortAndExcessFormValues, ShortAndExcessLookups } from "../types/shortAndExcess.types";

type Props = {
  form: UseFormReturn<ShortAndExcessFormValues>;
  lookups: ShortAndExcessLookups;
  disabled?: boolean;
  onValidSubmit: (values: ShortAndExcessFormValues) => void;
};

// Short and excess form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function ShortAndExcessForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Voucher">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher no." value="Generated on save" />
        <FormField control={control} name="writeOff" label="Write off" type="radio" options={WRITE_OFF_OPTIONS} />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
      </FormSection>

      <FormSection title="Accounts and amount">
        <FormField
          control={control} name="debitAccount" label="Debit account" type="lookup"
          options={[SHORT_AND_EXCESS_ACCOUNT, ...lookups.accounts.options]}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField
          control={control} name="creditAccount" label="Credit account" type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="knockOff" label="Knock off" type="checkbox" />
        <FormField control={control} name="amount" label="Amount" type="amount" />
        <FormField control={control} name="costCentre" label="Cost center" type="select" options={lookups.costCentres.options} loading={lookups.costCentres.loading} />
      </FormSection>
    </TransactionForm>
  );
}
