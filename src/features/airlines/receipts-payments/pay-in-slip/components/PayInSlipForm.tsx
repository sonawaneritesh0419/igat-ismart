import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, CLEARING_TYPE_OPTIONS, DEPOSIT_TYPE_OPTIONS, DOCUMENT_TYPE_OPTIONS } from "../constants/payInSlipConstants";
import type { PayInSlipFormValues, PayInSlipLookups } from "../types/payInSlip.types";

type Props = {
  form: UseFormReturn<PayInSlipFormValues>;
  lookups: PayInSlipLookups;
  disabled?: boolean;
  onValidSubmit: (values: PayInSlipFormValues) => void;
};

// Pay-in slip cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function PayInSlipForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="batchNumber" label="Batch number" />
        <FormField control={control} name="depositType" label="Deposit type" type="select" options={DEPOSIT_TYPE_OPTIONS} />
        <FormField control={control} name="documentType" label="Document type" type="select" options={DOCUMENT_TYPE_OPTIONS} />
        <FormField control={control} name="clearingType" label="Clearing type" type="select" options={CLEARING_TYPE_OPTIONS} />
        <FormField control={control} name="bank" label="Bank" type="select" options={lookups.banks.options} loading={lookups.banks.loading} />
        <ReadOnlyField label="Amount" value={form.watch("amount")} format="amount" description="From Enter denomination" />
      </FormSection>
    </TransactionForm>
  );
}
