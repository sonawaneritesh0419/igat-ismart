import type { UseFormReturn } from "react-hook-form";
import { EditableDataGrid, FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, TICKET_TYPE_OPTIONS, emptyLine, gridColumns } from "../constants/reissueInvoiceConstants";
import type { ReissueInvoiceFormValues, ReissueInvoiceLookups } from "../types/reissueInvoice.types";

type Props = {
  form: UseFormReturn<ReissueInvoiceFormValues>;
  lookups: ReissueInvoiceLookups;
  disabled?: boolean;
  onValidSubmit: (values: ReissueInvoiceFormValues) => void;
};

// Reissue invoice cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function ReissueInvoiceForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Invoice details">
        <ReadOnlyField label="Invoice number" value="Generated on save" />
        <FormField control={control} name="date" label="Date" type="date" />
        <FormField control={control} name="originalTicketNumber" label="Original ticket number" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="ticketType" label="Ticket type" type="select" options={TICKET_TYPE_OPTIONS} />
        <FormField
          control={control} name="debtor" label="Debtor"
          type="lookup"
          options={lookups.agents.options}
          loading={lookups.agents.loading}
          onSearch={lookups.agents.onSearch}
        />
        <FormField control={control} name="passengerName" label="Passenger name" />
      </FormSection>
      <FormSection title="Fare">
        <FormField control={control} name="mcoNumber" label="MCO number" />
        <FormField control={control} name="fare" label="Fare" type="amount" />
        <FormField control={control} name="tax" label="Tax" type="amount" />
        <FormField control={control} name="additionalFare" label="Additional fare" type="amount" />
        <FormField control={control} name="additionalTax" label="Additional tax" type="amount" />
        <FormField control={control} name="remarks" label="Remarks" type="textarea" wide />
      </FormSection>
      <FormSection title="Old tickets" grid={false}>
        <EditableDataGrid control={control} name="lines" columns={gridColumns} emptyRow={emptyLine} disabled={disabled} />
      </FormSection>
    </TransactionForm>
  );
}
