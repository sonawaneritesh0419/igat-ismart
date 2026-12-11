import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, FORTNIGHT_OPTIONS, MONTH_OPTIONS, SALE_OR_REFUND_OPTIONS, STATUS_OPTIONS } from "../constants/gsaCalculationConstants";
import type { GsaCalculationFormValues, GsaCalculationLookups } from "../types/gsaCalculation.types";

type Props = {
  form: UseFormReturn<GsaCalculationFormValues>;
  lookups: GsaCalculationLookups;
  disabled?: boolean;
  onValidSubmit: (values: GsaCalculationFormValues) => void;
};

// GSA calculation cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function GsaCalculationForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="saleOrRefund" label="Sale or refund" type="select" options={SALE_OR_REFUND_OPTIONS} />
        <FormField control={control} name="fortnight" label="Fortnight" type="select" options={FORTNIGHT_OPTIONS} />
        <FormField control={control} name="month" label="Month" type="select" options={MONTH_OPTIONS} />
        <FormField control={control} name="gsaCommissionPercent" label="GSA commission %" type="number" />
        <FormField control={control} name="status" label="Status" type="select" options={STATUS_OPTIONS} />
        <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
      </FormSection>
    </MasterForm>
  );
}
