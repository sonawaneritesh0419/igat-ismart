import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, RECEIPT_TYPE_OPTIONS, TYPE_OPTIONS } from "../constants/cargoChargesCorrectionAdviceConstants";
import type { CargoChargesCorrectionAdviceFormValues, CargoChargesCorrectionAdviceLookups } from "../types/cargoChargesCorrectionAdvice.types";
import { calculateCargoChargesCorrectionAdvice } from "../utils/cargoChargesCorrectionAdviceHelpers";

type Props = {
  form: UseFormReturn<CargoChargesCorrectionAdviceFormValues>;
  lookups: CargoChargesCorrectionAdviceLookups;
  disabled?: boolean;
  onValidSubmit: (values: CargoChargesCorrectionAdviceFormValues) => void;
};

// Cargo charges correction advice cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function CargoChargesCorrectionAdviceForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateCargoChargesCorrectionAdvice(useWatch({ control }));

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="date" label="Date" type="date" />
        <ReadOnlyField label="Voucher number" value="Generated on save" />
        <FormField control={control} name="type" label="Type" type="select" options={TYPE_OPTIONS} />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
        <FormField control={control} name="awbNumber" label="AWB number" />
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
        <FormField control={control} name="cgst" label="CGST" type="amount" />
        <FormField control={control} name="sgst" label="SGST" type="amount" />
        <FormField control={control} name="igst" label="IGST" type="amount" />
        <ReadOnlyField label="Total amount" value={totals.totalAmount} format="amount" description="Calculated on screen" />
        <FormField control={control} name="receiptType" label="Receipt type" type="select" options={RECEIPT_TYPE_OPTIONS} />
      </FormSection>
    </TransactionForm>
  );
}
