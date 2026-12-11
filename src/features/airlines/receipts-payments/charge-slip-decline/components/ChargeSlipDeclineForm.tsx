import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, TYPE_OPTIONS } from "../constants/chargeSlipDeclineConstants";
import type { ChargeSlipDeclineFormValues, ChargeSlipDeclineLookups } from "../types/chargeSlipDecline.types";

type Props = {
  form: UseFormReturn<ChargeSlipDeclineFormValues>;
  lookups: ChargeSlipDeclineLookups;
  disabled?: boolean;
  onValidSubmit: (values: ChargeSlipDeclineFormValues) => void;
};

// Charge slip decline cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function ChargeSlipDeclineForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher number" value="Generated on save" />
        <FormField control={control} name="chargeSlipNumber" label="Charge slip number" />
        <FormField control={control} name="type" label="Type" type="select" options={TYPE_OPTIONS} />
        <FormField
          control={control} name="debtor" label="Debtor"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="cardReferenceMasked" label="Card reference (masked)" />
        <FormField control={control} name="approvalCode" label="Approval code" />
        <FormField control={control} name="amount" label="Amount" type="amount" />
      </FormSection>
    </TransactionForm>
  );
}
