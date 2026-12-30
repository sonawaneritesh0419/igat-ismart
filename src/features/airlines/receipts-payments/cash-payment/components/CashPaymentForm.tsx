import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { CASH_ACCOUNT, FORM_ID, IMPREST_CONTROL_ACCOUNT, TYPE_OPTIONS } from "../constants/cashPaymentConstants";
import type { CashPaymentFormValues, CashPaymentLookups } from "../types/cashPayment.types";

type Props = {
  form: UseFormReturn<CashPaymentFormValues>;
  lookups: CashPaymentLookups;
  disabled?: boolean;
  onValidSubmit: (values: CashPaymentFormValues) => void;
};

// Cash payment form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function CashPaymentForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Voucher">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher no." value="Generated on save" />
        <FormField control={control} name="type" label="Type" type="radio" options={TYPE_OPTIONS} />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
      </FormSection>

      <FormSection title="Accounts and amount">
        <FormField
          control={control} name="debitAccount" label="Debit account" type="lookup"
          options={[IMPREST_CONTROL_ACCOUNT, ...lookups.accounts.options]}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="employee" label="Employee" type="select" options={lookups.employees.options} loading={lookups.employees.loading} />
        <FormField
          control={control} name="creditAccount" label="Credit account" type="lookup"
          options={[CASH_ACCOUNT, ...lookups.accounts.options]}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="amount" label="Amount" type="amount" />
      </FormSection>
    </TransactionForm>
  );
}
