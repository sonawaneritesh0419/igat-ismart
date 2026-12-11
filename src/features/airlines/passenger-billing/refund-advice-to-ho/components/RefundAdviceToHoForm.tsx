import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, SORT_BY_OPTIONS } from "../constants/refundAdviceToHoConstants";
import type { RefundAdviceToHoFormValues } from "../types/refundAdviceToHo.types";

type Props = {
  form: UseFormReturn<RefundAdviceToHoFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: RefundAdviceToHoFormValues) => void;
};

// Refund advice to HO cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function RefundAdviceToHoForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="sortBy" label="Sort by" type="select" options={SORT_BY_OPTIONS} />
      </FormSection>
    </MasterForm>
  );
}
