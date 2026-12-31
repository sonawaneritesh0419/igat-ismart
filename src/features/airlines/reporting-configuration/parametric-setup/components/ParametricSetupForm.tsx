import { useWatch, type UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import {
  ACCOUNTING_CONTROL_OPTIONS,
  FORM_ID,
  PROCESS_CONTROL_OPTIONS,
  SECTION_OPTIONS,
  SUN_GL_CODE_FIELDS,
} from "../constants/parametricSetupConstants";
import type { ParametricSetupFormValues } from "../types/parametricSetup.types";
import { LinkedAccountsSection } from "./LinkedAccountsSection";

type Props = {
  form: UseFormReturn<ParametricSetupFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: ParametricSetupFormValues) => void;
};

// Parametric setup form. Six checkboxes at the top (as on the old screen); each one,
// when ticked, shows its own part below, and hides it again when unticked (a toggle).
// Several parts can be open at once. VALIDATION: off from Phase 8 (zod rules come in Phase 19).
export function ParametricSetupForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const open = useWatch({ control, name: "sections" });

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Parametric setup">
        {SECTION_OPTIONS.map((option) => (
          <FormField key={option.name} control={control} name={`sections.${option.name}`} label={option.label} type="checkbox" />
        ))}
      </FormSection>

      {open.processControl && (
        <FormSection title="Process control">
          {PROCESS_CONTROL_OPTIONS.map((option) => (
            <FormField key={option.name} control={control} name={`processControl.${option.name}`} label={option.label} type="checkbox" />
          ))}
        </FormSection>
      )}

      {open.accountingControls && (
        <FormSection title="Accounting control">
          {ACCOUNTING_CONTROL_OPTIONS.map((option) => (
            <FormField key={option.name} control={control} name={`accountingControls.${option.name}`} label={option.label} type="checkbox" wide />
          ))}
        </FormSection>
      )}

      {open.sunGlCodes && (
        <FormSection title="Linking of Sun codes">
          {SUN_GL_CODE_FIELDS.map((field) => (
            <FormField key={field.name} control={control} name={`sunGlCodes.${field.name}`} label={field.label} />
          ))}
        </FormSection>
      )}

      {open.bankAccounts && <LinkedAccountsSection form={form} name="bankAccounts" title="Linking of bank accounts" disabled={disabled} />}
      {open.creditCardCompany && <LinkedAccountsSection form={form} name="creditCardAccounts" title="Linking of credit card accounts" disabled={disabled} />}
      {open.expenseAccounts && <LinkedAccountsSection form={form} name="expenseAccounts" title="Linking of expense accounts" disabled={disabled} />}
    </MasterForm>
  );
}
