import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { CASH_ACCOUNT, FORM_ID, TYPE_OPTIONS } from "../constants/cashReceiptConstants";
import type { CashReceiptFormValues, CashReceiptLookups } from "../types/cashReceipt.types";

type Props = {
  form: UseFormReturn<CashReceiptFormValues>;
  lookups: CashReceiptLookups;
  disabled?: boolean;
  onValidSubmit: (values: CashReceiptFormValues) => void;
};

// Cash receipt form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function CashReceiptForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Voucher">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher no." value="Generated on save" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="type" label="Type" type="radio" options={TYPE_OPTIONS} />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
      </FormSection>

      <FormSection title="Accounts">
        <FormField
          control={control} name="debitAccount" label="Debit account" type="lookup"
          options={[CASH_ACCOUNT, ...lookups.accounts.options]}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="employee" label="Employee" type="select" options={lookups.employees.options} loading={lookups.employees.loading} />
        <FormField
          control={control} name="creditAccount" label="Credit account" type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="amount" label="Amount" type="amount" />
        <FormField control={control} name="panNumber" label="PAN no." />
      </FormSection>

      <FormSection title="Options">
        <FormField control={control} name="form60Received" label="Form 60 received" type="checkbox" />
        <FormField control={control} name="address" label="Address" type="checkbox" />
        <FormField control={control} name="knockOff" label="Knock off" type="checkbox" />
        <FormField control={control} name="interBranchKnockOff" label="Inter branch knock off" type="checkbox" />
      </FormSection>
    </TransactionForm>
  );
}
