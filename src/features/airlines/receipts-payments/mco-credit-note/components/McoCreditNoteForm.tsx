import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, MCO_TYPE_OPTIONS } from "../constants/mcoCreditNoteConstants";
import { calculateMcoCreditNote } from "../utils/mcoCreditNoteHelpers";
import type { McoCreditNoteFormValues, McoCreditNoteLookups } from "../types/mcoCreditNote.types";

type Props = {
  form: UseFormReturn<McoCreditNoteFormValues>;
  lookups: McoCreditNoteLookups;
  disabled?: boolean;
  onValidSubmit: (values: McoCreditNoteFormValues) => void;
};

// MCO credit note form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function McoCreditNoteForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateMcoCreditNote(useWatch({ control }));

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Credit note">
        <FormField control={control} name="date" label="Date" type="date" />
        <ReadOnlyField label="Credit note no." value="Generated on save" />
        <FormField control={control} name="mcoType" label="Type of MCO" type="radio" options={MCO_TYPE_OPTIONS} />
        <FormField control={control} name="mcoNumber" label="MCO no." />
        <FormField control={control} name="ctrlNumber" label="Ctrl. no." />
        <FormField
          control={control} name="debtor" label="Debtor" type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
      </FormSection>

      <FormSection title="Passenger">
        <FormField control={control} name="title" label="Title" />
        <FormField control={control} name="surname" label="Surname" />
        <FormField control={control} name="middleName" label="Middle name" />
        <FormField control={control} name="firstName" label="First name" />
        <FormField control={control} name="ticketNumber" label="Ticket no." />
      </FormSection>

      <FormSection title="Amounts">
        <FormField control={control} name="ncfa" label="NCFA" type="amount" />
        <FormField control={control} name="mcoFare" label="MCO fare" type="amount" />
        <FormField control={control} name="mcoTax" label="MCO tax" type="amount" />
        <FormField control={control} name="handling" label="- Handling" type="amount" />
        <FormField control={control} name="iataCommission" label="IATA commission" type="amount" />
        <ReadOnlyField label="Net credit" value={totals.netCredit} format="amount" description="Fare + tax - handling - IATA commission" />
        <FormField control={control} name="psrRemarks" label="PSR remarks" type="textarea" wide />
        <FormField control={control} name="address" label="Address" type="checkbox" />
      </FormSection>
    </TransactionForm>
  );
}
