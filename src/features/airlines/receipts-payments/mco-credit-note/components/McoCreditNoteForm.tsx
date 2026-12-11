import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, MCO_TYPE_OPTIONS } from "../constants/mcoCreditNoteConstants";
import type { McoCreditNoteFormValues, McoCreditNoteLookups } from "../types/mcoCreditNote.types";
import { calculateMcoCreditNote } from "../utils/mcoCreditNoteHelpers";

type Props = {
  form: UseFormReturn<McoCreditNoteFormValues>;
  lookups: McoCreditNoteLookups;
  disabled?: boolean;
  onValidSubmit: (values: McoCreditNoteFormValues) => void;
};

// MCO credit note cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function McoCreditNoteForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateMcoCreditNote(useWatch({ control }));

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="date" label="Date" type="date" />
        <ReadOnlyField label="Credit note number" value="Generated on save" />
        <FormField control={control} name="mcoType" label="MCO type" type="select" options={MCO_TYPE_OPTIONS} />
        <FormField control={control} name="mcoNumber" label="MCO number" />
        <FormField
          control={control} name="debtor" label="Debtor"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="passengerName" label="Passenger name" />
        <FormField control={control} name="ticketNumber" label="Ticket number" />
        <FormField control={control} name="mcoFare" label="MCO fare" type="amount" />
        <FormField control={control} name="mcoTax" label="MCO tax" type="amount" />
        <FormField control={control} name="handling" label="Handling" type="amount" />
        <ReadOnlyField label="Net credit" value={totals.netCredit} format="amount" description="Calculated on screen" />
        <FormField control={control} name="commission" label="Commission" type="amount" />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
      </FormSection>
    </TransactionForm>
  );
}
