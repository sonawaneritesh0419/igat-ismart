import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORTNIGHT_OPTIONS, MONTH_OPTIONS, SALE_OR_REFUND_OPTIONS, STATION_OPTIONS } from "@/features/airlines/shared/constants/periodOptions";
import { ALL_LOCATIONS, FORM_ID } from "../constants/orCommissionConstants";
import type { OrCommissionFormValues, OrCommissionLookups } from "../types/orCommission.types";

type Props = {
  form: UseFormReturn<OrCommissionFormValues>;
  lookups: OrCommissionLookups;
  disabled?: boolean;
  onValidSubmit: (values: OrCommissionFormValues) => void;
};

// OR commission form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function OrCommissionForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="OR commission">
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="station" label="Station" type="select" options={STATION_OPTIONS} placeholder="Select station" />
        <FormField control={control} name="location" label="Location" type="select" options={[ALL_LOCATIONS, ...lookups.locations.options]} loading={lookups.locations.loading} />
        <FormField control={control} name="fortnight" label="Fortnight" type="select" options={FORTNIGHT_OPTIONS} />
        <FormField control={control} name="month" label="Month" type="select" options={MONTH_OPTIONS} />
        <FormField control={control} name="saleOrRefund" label="Sale / refund" type="radio" options={SALE_OR_REFUND_OPTIONS} />
      </FormSection>
    </MasterForm>
  );
}
