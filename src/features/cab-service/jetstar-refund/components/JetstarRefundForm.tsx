import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/jetstarRefundConstants";
import type { JetstarRefundFormValues, JetstarRefundLookups } from "../types/jetstarRefund.types";
import { calculateJetstarRefund } from "../utils/jetstarRefundHelpers";

type Props = {
  form: UseFormReturn<JetstarRefundFormValues>;
  lookups: JetstarRefundLookups;
  disabled?: boolean;
  onValidSubmit: (values: JetstarRefundFormValues) => void;
};

// Jetstar refund cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function JetstarRefundForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateJetstarRefund(useWatch({ control }));

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Refund details">
        <FormField control={control} name="invoiceNumber" label="Invoice number" />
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
        <FormField control={control} name="sector" label="Sector" />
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
