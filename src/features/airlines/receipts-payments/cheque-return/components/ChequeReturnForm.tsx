import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm, optionLabel } from "@/shared/components/common";
import { formatDisplayDate } from "@/shared/utils";
import { FORM_ID } from "../constants/chequeReturnConstants";
import type { ChequeReturnFormValues, ChequeReturnLookups } from "../types/chequeReturn.types";

type Props = {
  form: UseFormReturn<ChequeReturnFormValues>;
  lookups: ChequeReturnLookups;
  disabled?: boolean;
  onValidSubmit: (values: ChequeReturnFormValues) => void;
};

// Cheque return form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function ChequeReturnForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  // "Details of cheque" come from Get details and are shown read-only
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
        <ReadOnlyField label="Amount" value={values.amount} format="amount" />
      </FormSection>
    </TransactionForm>
  );
}
