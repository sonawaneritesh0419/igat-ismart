import { useWatch, type UseFormReturn } from "react-hook-form";
import { EditableDataGrid, FormField, FormSection, ReadOnlyField, TransactionForm } from "@/shared/components/common";
import { FORM_ID, emptyLine, gridColumns } from "../constants/ticketDetailsConstants";
import type { TicketDetailsFormValues, TicketDetailsLookups } from "../types/ticketDetails.types";
import { calculateTicketDetails } from "../utils/ticketDetailsHelpers";

type Props = {
  form: UseFormReturn<TicketDetailsFormValues>;
  lookups: TicketDetailsLookups;
  disabled?: boolean;
  onValidSubmit: (values: TicketDetailsFormValues) => void;
};

// Ticket details cha form (doc section 8, TransactionForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function TicketDetailsForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateTicketDetails(useWatch({ control }));

  return (
    <TransactionForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Ticket details">
        <FormField control={control} name="passengerName" label="Passenger name" />
        <FormField control={control} name="ticketNumber" label="Ticket number" />
        <FormField control={control} name="pnr" label="PNR" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="dateOfIssue" label="Date of issue" type="date" />
        <FormField control={control} name="costCentre" label="Cost centre" type="select" options={lookups.costCentres.options} loading={lookups.costCentres.loading} />
      </FormSection>
      <FormSection title="Fare">
        <FormField control={control} name="fare" label="Fare" type="amount" />
        <FormField control={control} name="nonCommissionableFare" label="Non commissionable fare" type="amount" />
        <FormField control={control} name="tax" label="Tax" type="amount" />
        <FormField control={control} name="airlineGst" label="Airline GST" type="amount" />
        <ReadOnlyField label="Net value" value={totals.netValue} format="amount" description="Calculated on screen" />
      </FormSection>
      <FormSection title="Sectors" grid={false}>
        <EditableDataGrid control={control} name="lines" columns={gridColumns} emptyRow={emptyLine} disabled={disabled} />
      </FormSection>
    </TransactionForm>
  );
}
