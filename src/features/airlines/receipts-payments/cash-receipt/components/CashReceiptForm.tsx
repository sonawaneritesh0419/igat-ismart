import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, TYPE_OPTIONS } from "../constants/cashReceiptConstants";
import type { CashReceiptFormValues, CashReceiptLookups } from "../types/cashReceipt.types";

type Props = {
  form: UseFormReturn<CashReceiptFormValues>;
  lookups: CashReceiptLookups;
  disabled?: boolean;
  onValidSubmit: (values: CashReceiptFormValues) => void;
};

// Cash receipt cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function CashReceiptForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher number" value="Generated on save" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="type" label="Type" type="select" options={TYPE_OPTIONS} />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
        <FormField
          control={control} name="debitAccount" label="Debit account"
          type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="employee" label="Employee" type="select" options={lookups.employees.options} loading={lookups.employees.loading} />
        <FormField
          control={control} name="creditAccount" label="Credit account"
          type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="amount" label="Amount" type="amount" />
        <FormField
          control={control} name="payer" label="Payer"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
      </FormSection>
    </TransactionForm>
  );
}
