import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/cargoRateTypesConstants";
import type { CargoRateTypesFormValues } from "../types/cargoRateTypes.types";

type Props = {
  form: UseFormReturn<CargoRateTypesFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: CargoRateTypesFormValues) => void;
};

// Cargo rate types cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function CargoRateTypesForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Rate types in use">
        <FormField control={control} name="general" label="General" type="checkbox" />
        <FormField control={control} name="minimum" label="Minimum" type="checkbox" />
        <FormField control={control} name="highDensity" label="High density" type="checkbox" />
        <FormField control={control} name="qRate" label="Q rate" type="checkbox" />
        <FormField control={control} name="mustRide" label="Must ride" type="checkbox" />
        <FormField control={control} name="valuable" label="Valuable" type="checkbox" />
        <FormField control={control} name="perishable" label="Perishable" type="checkbox" />
        <FormField control={control} name="dangerousGoods" label="Dangerous goods" type="checkbox" />
      </FormSection>
    </MasterForm>
  );
}
