import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, RECEIPT_TYPE_OPTIONS, TRIP_TYPE_OPTIONS } from "../constants/jetstarReceiptConstants";
import type { JetstarReceiptFormValues, JetstarReceiptLookups } from "../types/jetstarReceipt.types";
import { calculateJetstarReceipt } from "../utils/jetstarReceiptHelpers";

type Props = {
  form: UseFormReturn<JetstarReceiptFormValues>;
  lookups: JetstarReceiptLookups;
  disabled?: boolean;
  onValidSubmit: (values: JetstarReceiptFormValues) => void;
};

// Jetstar receipt cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function JetstarReceiptForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateJetstarReceipt(useWatch({ control }));

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Receipt details">
        <FormField control={control} name="receiptType" label="Receipt type" type="select" options={RECEIPT_TYPE_OPTIONS} />
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher number" value="Generated on save" />
        <FormField
          control={control} name="receivedFrom" label="Received from"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="pnr" label="PNR" />
        <FormField control={control} name="flightCode" label="Flight code" />
        <FormField control={control} name="sector" label="Sector" />
        <FormField control={control} name="tripType" label="Trip type" type="select" options={TRIP_TYPE_OPTIONS} />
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
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
      </FormSection>
      <FormSection title="Amounts">
        <FormField control={control} name="exchangeRate" label="Exchange rate" type="amount" />
        <FormField control={control} name="fare" label="Fare" type="amount" />
        <FormField control={control} name="tax" label="Tax" type="amount" />
        <FormField control={control} name="cancellationCharges" label="Cancellation charges" type="amount" />
        <FormField control={control} name="serviceCharges" label="Service charges" type="amount" />
        <FormField control={control} name="gst" label="GST" type="amount" />
        <ReadOnlyField label="Total" value={totals.total} format="amount" description="Calculated on screen" />
      </FormSection>
    </TransactionForm>
  );
}
