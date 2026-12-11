import { useWatch, type UseFormReturn } from "react-hook-form";
import { EditableDataGrid, FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, emptyLine, gridColumns } from "../constants/refundCreditNoteConstants";
import type { RefundCreditNoteFormValues, RefundCreditNoteLookups } from "../types/refundCreditNote.types";
import { calculateRefundCreditNote } from "../utils/refundCreditNoteHelpers";

type Props = {
  form: UseFormReturn<RefundCreditNoteFormValues>;
  lookups: RefundCreditNoteLookups;
  disabled?: boolean;
  onValidSubmit: (values: RefundCreditNoteFormValues) => void;
};

// Refund / credit note cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function RefundCreditNoteForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateRefundCreditNote(useWatch({ control }));

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Credit note details">
        <FormField control={control} name="date" label="Date" type="date" />
        <ReadOnlyField label="Credit note number" value="Generated on save" />
        <FormField control={control} name="ticketNumber" label="Ticket number" />
        <FormField control={control} name="tourCode" label="Tour code" />
        <FormField control={control} name="originalInvoice" label="Original invoice" />
        <FormField
          control={control} name="debtor" label="Debtor"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="passengerName" label="Passenger name" />
      </FormSection>
      <FormSection title="Amounts">
        <FormField control={control} name="fare" label="Fare" type="amount" />
        <FormField control={control} name="commission" label="Commission" type="amount" />
        <FormField control={control} name="tax" label="Tax" type="amount" />
        <FormField control={control} name="refundCharges" label="Refund charges" type="amount" />
        <ReadOnlyField label="Net refund" value={totals.netRefund} format="amount" description="Calculated on screen" />
      </FormSection>
      <FormSection title="Coupons" grid={false}>
        <EditableDataGrid control={control} name="lines" columns={gridColumns} emptyRow={emptyLine} disabled={disabled} />
      </FormSection>
    </TransactionForm>
  );
}
