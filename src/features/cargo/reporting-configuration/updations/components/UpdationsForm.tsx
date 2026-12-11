import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, DOCUMENT_TYPE_OPTIONS, MODULE_NAME_OPTIONS } from "../constants/updationsConstants";
import type { UpdationsFormValues } from "../types/updations.types";

type Props = {
  form: UseFormReturn<UpdationsFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: UpdationsFormValues) => void;
};

// Updations cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function UpdationsForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Details">
        <FormField control={control} name="moduleName" label="Module name" type="select" options={MODULE_NAME_OPTIONS} />
        <FormField control={control} name="description" label="Description" type="textarea" wide />
        <FormField control={control} name="documentType" label="Document type" type="select" options={DOCUMENT_TYPE_OPTIONS} />
        <FormField control={control} name="documentNumber" label="Document number" />
      </FormSection>
    </MasterForm>
  );
}
