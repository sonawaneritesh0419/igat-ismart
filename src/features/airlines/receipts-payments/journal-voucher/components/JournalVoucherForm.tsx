import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/journalVoucherConstants";
import type { JournalVoucherFormValues, JournalVoucherLookups } from "../types/journalVoucher.types";

type Props = {
  form: UseFormReturn<JournalVoucherFormValues>;
  lookups: JournalVoucherLookups;
  disabled?: boolean;
  onValidSubmit: (values: JournalVoucherFormValues) => void;
};

// Journal voucher form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function JournalVoucherForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Voucher">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher no." value="Generated on save" />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
      </FormSection>

      <FormSection title="Accounts and amount">
        <FormField
          control={control} name="debitAccount" label="Debit account" type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField
          control={control} name="creditAccount" label="Credit account" type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="amount" label="Amount" type="amount" />
        <FormField control={control} name="costCentre" label="Cost center" type="select" options={lookups.costCentres.options} loading={lookups.costCentres.loading} />
      </FormSection>
    </TransactionForm>
  );
}
