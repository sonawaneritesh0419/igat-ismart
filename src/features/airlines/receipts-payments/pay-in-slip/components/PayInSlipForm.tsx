import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { CLEARING_TYPE_OPTIONS, DEPOSIT_TYPE_OPTIONS, DOCUMENT_TYPE_OPTIONS, FORM_ID } from "../constants/payInSlipConstants";
import type { PayInSlipFormValues, PayInSlipLookups } from "../types/payInSlip.types";

type Props = {
  form: UseFormReturn<PayInSlipFormValues>;
  lookups: PayInSlipLookups;
  disabled?: boolean;
  onValidSubmit: (values: PayInSlipFormValues) => void;
};

// Pay-in slip form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function PayInSlipForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const [depositType, amount] = useWatch({ control, name: ["depositType", "amount"] });
  // As in the old screen, document type and clearing type are locked for a cash deposit
  const isCash = depositType === "CASH";

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Pay-in slip">
        <FormField control={control} name="batchNumber" label="Batch no." />
        <FormField control={control} name="depositType" label="Deposit" type="radio" options={DEPOSIT_TYPE_OPTIONS} />
        <FormField control={control} name="documentType" label="Document type" type="select" options={DOCUMENT_TYPE_OPTIONS} disabled={isCash} />
        <FormField control={control} name="clearingType" label="Clearing type" type="select" options={CLEARING_TYPE_OPTIONS} disabled={isCash} />
        <FormField control={control} name="bank" label="Bank" type="select" options={lookups.banks.options} loading={lookups.banks.loading} />
        {isCash && <ReadOnlyField label="Amount" value={amount} format="amount" description="Total from Enter denominations" />}
      </FormSection>
    </TransactionForm>
  );
}
