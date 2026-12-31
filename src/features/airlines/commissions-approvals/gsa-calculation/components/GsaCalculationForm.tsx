import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORTNIGHT_OPTIONS, MONTH_OPTIONS, SALE_OR_REFUND_OPTIONS, STATION_OPTIONS } from "@/features/airlines/shared/constants/periodOptions";
import { FORM_ID } from "../constants/gsaCalculationConstants";
import type { GsaCalculationFormValues, GsaCalculationLookups } from "../types/gsaCalculation.types";

type Props = {
  form: UseFormReturn<GsaCalculationFormValues>;
  lookups: GsaCalculationLookups;
  disabled?: boolean;
  onValidSubmit: (values: GsaCalculationFormValues) => void;
};

// GSA calculation form. Order follows the old system screen.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function GsaCalculationForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="GSA calculation">
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="saleOrRefund" label="Sale / refund" type="radio" options={SALE_OR_REFUND_OPTIONS} />
        <FormField control={control} name="fortnight" label="Fortnight" type="select" options={FORTNIGHT_OPTIONS} />
        <FormField control={control} name="month" label="Month" type="select" options={MONTH_OPTIONS} />
        <FormField control={control} name="gsaCommissionPercent" label="GSA comm %" type="number" />
        <FormField control={control} name="station" label="Station" type="select" options={STATION_OPTIONS} />
        <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
      </FormSection>
    </MasterForm>
  );
}
