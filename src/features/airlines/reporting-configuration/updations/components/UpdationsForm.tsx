import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { DESCRIPTION_OPTIONS, FORM_ID, MODULE_NAME_OPTIONS } from "../constants/updationsConstants";
import type { UpdationsFormValues } from "../types/updations.types";

type Props = {
  form: UseFormReturn<UpdationsFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: UpdationsFormValues) => void;
};

// Updations form. Order follows the old system screen: module name, then the description list.
// VALIDATION: client validation is off from Phase 8 (zod rules come in Phase 19).
export function UpdationsForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;
  // The description list depends on the module
  const moduleName = useWatch({ control, name: "moduleName" });

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Updations">
        <FormField control={control} name="moduleName" label="Module name" type="select" options={MODULE_NAME_OPTIONS} />
        <FormField control={control} name="description" label="Description" type="radio" options={DESCRIPTION_OPTIONS[moduleName] ?? []} wide />
      </FormSection>
    </MasterForm>
  );
}
