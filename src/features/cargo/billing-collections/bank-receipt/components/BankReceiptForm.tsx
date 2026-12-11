import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, PAYMENT_TYPE_OPTIONS, TRANSACTION_TYPE_OPTIONS } from "../constants/bankReceiptConstants";
import type { BankReceiptFormValues, BankReceiptLookups } from "../types/bankReceipt.types";

type Props = {
  form: UseFormReturn<BankReceiptFormValues>;
  lookups: BankReceiptLookups;
  disabled?: boolean;
  onValidSubmit: (values: BankReceiptFormValues) => void;
};

// Bank receipt cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function BankReceiptForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher number" value="Generated on save" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="transactionType" label="Transaction type" type="select" options={TRANSACTION_TYPE_OPTIONS} />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
        <FormField control={control} name="paymentType" label="Payment type" type="select" options={PAYMENT_TYPE_OPTIONS} />
        <FormField control={control} name="chequeOrUtrNumber" label="Cheque or UTR number" />
        <FormField control={control} name="date" label="Date" type="date" />
        <FormField control={control} name="bank" label="Bank" type="select" options={lookups.banks.options} loading={lookups.banks.loading} />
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
        <FormField control={control} name="taxAmount" label="Tax amount" type="amount" />
      </FormSection>
    </TransactionForm>
  );
}
