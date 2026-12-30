import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import {
  CHEQUES_IN_HAND_ACCOUNT,
  CLEARING_TYPE_OPTIONS,
  FORM_ID,
  INSTRUMENT_TYPE_OPTIONS,
  RECEIPT_TYPE_OPTIONS,
} from "../constants/bankReceiptConstants";
import type { BankReceiptFormValues, BankReceiptLookups } from "../types/bankReceipt.types";

type Props = {
  form: UseFormReturn<BankReceiptFormValues>;
  lookups: BankReceiptLookups;
  disabled?: boolean;
  onValidSubmit: (values: BankReceiptFormValues) => void;
};

// Bank receipt form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function BankReceiptForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Voucher">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher no." value="Generated on save" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="receiptType" label="Type" type="radio" options={RECEIPT_TYPE_OPTIONS} wide />
        <FormField control={control} name="batchNumber" label="Batch no." />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
      </FormSection>

      <FormSection title="Instrument">
        <FormField control={control} name="instrumentType" label="Type" type="select" options={INSTRUMENT_TYPE_OPTIONS} />
        <FormField control={control} name="instrumentNumber" label="Number" />
        <FormField control={control} name="chequeMicr" label="Chq MICR" />
        <FormField control={control} name="chequeDate" label="Chq date" type="date" />
        <FormField control={control} name="drawnOn" label="Drawn on" type="select" options={lookups.banks.options} loading={lookups.banks.loading} />
        <FormField control={control} name="clearingType" label="Clearing type" type="select" options={CLEARING_TYPE_OPTIONS} />
      </FormSection>

      <FormSection title="Accounts and amount">
        <FormField
          control={control} name="debitAccount" label="Debit account" type="lookup"
          options={[CHEQUES_IN_HAND_ACCOUNT, ...lookups.accounts.options]}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField
          control={control} name="creditAccount" label="Credit account" type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="amount" label="Amount [INR]" type="amount" />
        <FormField control={control} name="adjustAmount" label="Adjust amount" type="amount" />
        <FormField control={control} name="bankCharges" label="Bank charges" type="amount" />
        <FormField control={control} name="description" label="Description" type="textarea" wide />
      </FormSection>

      <FormSection title="Options">
        <FormField control={control} name="address" label="Address" type="checkbox" />
        <FormField control={control} name="knockOff" label="Knock off" type="checkbox" />
        <FormField control={control} name="interBranchKnockOff" label="Inter branch knock off" type="checkbox" />
        <FormField control={control} name="chargeSlipKnockOff" label="Chargeslip knock off" type="checkbox" />
      </FormSection>
    </TransactionForm>
  );
}
