import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, DEBIT_OR_CREDIT_BALANCE_OPTIONS } from "../constants/shortAndExcessConstants";
import type { ShortAndExcessFormValues, ShortAndExcessLookups } from "../types/shortAndExcess.types";

type Props = {
  form: UseFormReturn<ShortAndExcessFormValues>;
  lookups: ShortAndExcessLookups;
  disabled?: boolean;
  onValidSubmit: (values: ShortAndExcessFormValues) => void;
};

// Short and excess cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function ShortAndExcessForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher number" value="Generated on save" />
        <FormField control={control} name="debitOrCreditBalance" label="Debit or credit balance" type="select" options={DEBIT_OR_CREDIT_BALANCE_OPTIONS} />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
        <FormField
          control={control} name="debitAccount" label="Debit account"
          type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField
          control={control} name="creditAccount" label="Credit account"
          type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="amount" label="Amount" type="amount" />
        <FormField control={control} name="costCentre" label="Cost centre" type="select" options={lookups.costCentres.options} loading={lookups.costCentres.loading} />
      </FormSection>
    </TransactionForm>
  );
}
