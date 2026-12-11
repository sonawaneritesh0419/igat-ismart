import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm, ReadOnlyField } from "@/shared/components/common";
import { FORM_ID } from "../constants/awbInventoryReceiptAtHoConstants";
import type { AwbInventoryReceiptAtHoFormValues, AwbInventoryReceiptAtHoLookups } from "../types/awbInventoryReceiptAtHo.types";
import { calculateAwbInventoryReceiptAtHo } from "../utils/awbInventoryReceiptAtHoHelpers";

type Props = {
  form: UseFormReturn<AwbInventoryReceiptAtHoFormValues>;
  lookups: AwbInventoryReceiptAtHoLookups;
  disabled?: boolean;
  onValidSubmit: (values: AwbInventoryReceiptAtHoFormValues) => void;
};

// AWB inventory receipt at HO cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function AwbInventoryReceiptAtHoForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const totals = calculateAwbInventoryReceiptAtHo(useWatch({ control }));

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="receiptDate" label="Receipt date" type="date" />
        <FormField control={control} name="airline" label="Airline" type="select" options={lookups.airlines.options} loading={lookups.airlines.loading} />
        <FormField control={control} name="prefix" label="Prefix" />
        <FormField control={control} name="seriesFrom" label="Series from" type="number" />
        <FormField control={control} name="seriesTo" label="Series to" type="number" />
        <ReadOnlyField label="Total" value={totals.total} description="Calculated on screen" />
      </FormSection>
    </MasterForm>
  );
}
