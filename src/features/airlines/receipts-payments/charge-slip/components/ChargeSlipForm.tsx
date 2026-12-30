import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import {
  CHARGE_TYPE_OPTIONS,
  CREDIT_CARD_CONTROL_ACCOUNT,
  FORM_ID,
  MONTH_OPTIONS,
  YEAR_OPTIONS,
} from "../constants/chargeSlipConstants";
import type { ChargeSlipFormValues, ChargeSlipLookups } from "../types/chargeSlip.types";

type Props = {
  form: UseFormReturn<ChargeSlipFormValues>;
  lookups: ChargeSlipLookups;
  disabled?: boolean;
  onValidSubmit: (values: ChargeSlipFormValues) => void;
};

// Charge slip form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function ChargeSlipForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Voucher">
        <FormField control={control} name="voucherDate" label="Voucher date" type="date" />
        <ReadOnlyField label="Voucher no." value="Generated on save" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="approvalCode" label="Approval code" />
        <FormField control={control} name="approvalTakenBy" label="Approval taken by" type="select" options={lookups.employees.options} loading={lookups.employees.loading} />
      </FormSection>

      <FormSection title="Card">
        <FormField
          control={control} name="creditCardAccount" label="Credit card account" type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="bankApprovalCode" label="Bank approval code" />
        <FormField control={control} name="chargeSlipNumber" label="Charge slip no." />
        <FormField control={control} name="chargeType" label="Charge type" type="select" options={CHARGE_TYPE_OPTIONS} />
        <FormField control={control} name="batchNumber" label="Batch no." description="In case of EDC, key in the batch no." />
        <FormField control={control} name="cardLastFour" label="Credit card no. (last 4 digits)" maxLength={4} />
        <FormField control={control} name="validUptoMonth" label="Valid upto: month" type="select" options={MONTH_OPTIONS} />
        <FormField control={control} name="validUptoYear" label="Valid upto: year" type="select" options={YEAR_OPTIONS} />
        <FormField control={control} name="particulars" label="Particulars" type="textarea" wide />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
      </FormSection>

      <FormSection title="Accounts and amount">
        <FormField
          control={control} name="debitAccount" label="Debit account" type="lookup"
          options={[CREDIT_CARD_CONTROL_ACCOUNT, ...lookups.accounts.options]}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField
          control={control} name="creditAccount" label="Credit account" type="lookup"
          options={lookups.accounts.options}
          loading={lookups.accounts.loading}
          onSearch={lookups.accounts.onSearch}
        />
        <FormField control={control} name="amount" label="Amount" type="amount" />
      </FormSection>

      <FormSection title="Options">
        <FormField control={control} name="addressOfWalkIn" label="Address of walk in" type="checkbox" />
        <FormField control={control} name="knockOff" label="Knock off" type="checkbox" />
        <FormField control={control} name="interBranchKnockOff" label="Inter branch knock off" type="checkbox" />
      </FormSection>
    </TransactionForm>
  );
}
