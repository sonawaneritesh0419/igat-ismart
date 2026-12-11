import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, WEIGHT_BASIS_OPTIONS } from "../constants/paidDueToCarrierConstants";
import type { PaidDueToCarrierFormValues } from "../types/paidDueToCarrier.types";

type Props = {
  form: UseFormReturn<PaidDueToCarrierFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: PaidDueToCarrierFormValues) => void;
};

// Paid due to carrier cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function PaidDueToCarrierForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Rates">
        <FormField control={control} name="fuelSurchargeRate" label="Fuel surcharge rate" type="amount" />
        <FormField control={control} name="securityChargeRate" label="Security charge rate" type="amount" />
        <FormField control={control} name="xRayRate" label="X-ray rate" type="amount" />
        <FormField control={control} name="weightBasis" label="Weight basis" type="select" options={WEIGHT_BASIS_OPTIONS} />
        <FormField control={control} name="minimumAwc" label="Minimum AWC" type="amount" />
        <FormField control={control} name="awcRate" label="AWC rate" type="amount" />
      </FormSection>
    </MasterForm>
  );
}
