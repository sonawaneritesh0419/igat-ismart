import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm, optionLabel } from "@/shared/components/common";
import { FORM_ID, TYPE_OPTIONS } from "../constants/chargeSlipDeclineConstants";
import type { ChargeSlipDeclineFormValues, ChargeSlipDeclineLookups } from "../types/chargeSlipDecline.types";

type Props = {
  form: UseFormReturn<ChargeSlipDeclineFormValues>;
  lookups: ChargeSlipDeclineLookups;
  disabled?: boolean;
  onValidSubmit: (values: ChargeSlipDeclineFormValues) => void;
};

// Charge slip decline form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function ChargeSlipDeclineForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  // "Details of charge slip" come from Get details and are shown read-only
  const values = useWatch({ control });

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Voucher">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher no." value="Generated on save" />
        <FormField control={control} name="chargeSlipNumber" label="Charge slip no." />
        <FormField control={control} name="type" label="Type" type="select" options={TYPE_OPTIONS} />
      </FormSection>

      <FormSection title="Details of charge slip">
        <ReadOnlyField label="Charge slip no." value={values.chargeSlipNumber} />
        <ReadOnlyField label="Valid upto" value={values.validUpto} />
        <ReadOnlyField label="Debtor" value={optionLabel(lookups.agents.options, values.debtor) || values.debtor} />
        <ReadOnlyField label="Card no." value={values.cardReferenceMasked} />
        <ReadOnlyField label="Approval code" value={values.approvalCode} />
        <ReadOnlyField label="Approval taken by" value={values.approvalTakenBy} />
        <ReadOnlyField label="Amount" value={values.amount} format="amount" />
      </FormSection>
    </TransactionForm>
  );
}
