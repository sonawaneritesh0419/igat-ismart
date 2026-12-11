import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, CHARGE_TYPE_OPTIONS } from "../constants/chargeSlipConstants";
import type { ChargeSlipFormValues, ChargeSlipLookups } from "../types/chargeSlip.types";

type Props = {
  form: UseFormReturn<ChargeSlipFormValues>;
  lookups: ChargeSlipLookups;
  disabled?: boolean;
  onValidSubmit: (values: ChargeSlipFormValues) => void;
};

// Charge slip cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function ChargeSlipForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher number" value="Generated on save" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="approvalTakenBy" label="Approval taken by" type="select" options={lookups.employees.options} loading={lookups.employees.loading} />
        <FormField control={control} name="approvalCode" label="Approval code" />
        <FormField
          control={control} name="creditCardAccount" label="Credit card account"
          type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="chargeSlipNumber" label="Charge slip number" />
        <FormField control={control} name="chargeType" label="Charge type" type="select" options={CHARGE_TYPE_OPTIONS} />
        <FormField control={control} name="cardReferenceMasked" label="Card reference (masked)" />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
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
      </FormSection>
    </TransactionForm>
  );
}
