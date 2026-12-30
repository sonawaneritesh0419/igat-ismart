import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm, optionLabel } from "@/shared/components/common";
import { formatDisplayDate } from "@/shared/utils";
import { FORM_ID } from "../constants/chequeDishonourConstants";
import { calculateBankChargesTotal } from "../utils/chequeDishonourHelpers";
import type { ChequeDishonourFormValues, ChequeDishonourLookups } from "../types/chequeDishonour.types";

type Props = {
  form: UseFormReturn<ChequeDishonourFormValues>;
  lookups: ChequeDishonourLookups;
  disabled?: boolean;
  onValidSubmit: (values: ChequeDishonourFormValues) => void;
};

// Cheque dishonour form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function ChequeDishonourForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  // "Details of cheque" come from Get details and are shown read-only; charges are entered
  const values = useWatch({ control });

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Voucher">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher no." value="Generated on save" />
        <FormField control={control} name="chequeMicr" label="Chq MICR" />
        <FormField control={control} name="chequeNumber" label="Number" />
      </FormSection>

      <FormSection title="Details of cheque">
        <ReadOnlyField label="Bank receipt no." value={values.bankReceiptNumber} />
        <ReadOnlyField label="Bank receipt date" value={formatDisplayDate(values.bankReceiptDate)} />
        <ReadOnlyField label="Cheque date" value={formatDisplayDate(values.chequeDate)} />
        <ReadOnlyField label="Drawn on" value={optionLabel(lookups.banks.options, values.drawnOn) || values.drawnOn} />
        <ReadOnlyField label="Debtor" value={optionLabel(lookups.agents.options, values.debtor) || values.debtor} />
        <ReadOnlyField label="Payin slip batch no." value={values.payInSlipBatch} />
        <ReadOnlyField label="Amount" value={values.amount} format="amount" />
        <ReadOnlyField label="Bank charges total" value={calculateBankChargesTotal(values)} format="amount" description="Bank charges + IGST + CGST + SGST" />
        <FormField control={control} name="bankCharges" label="Bank charges" type="amount" />
        <FormField control={control} name="igst" label="IGST" type="amount" />
        <FormField control={control} name="cgst" label="CGST" type="amount" />
        <FormField control={control} name="sgst" label="SGST" type="amount" />
      </FormSection>
    </TransactionForm>
  );
}
