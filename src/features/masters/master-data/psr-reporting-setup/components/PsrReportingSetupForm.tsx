import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/psrReportingSetupConstants";
import type { PsrReportingSetupFormValues } from "../types/psrReportingSetup.types";

type Props = {
  form: UseFormReturn<PsrReportingSetupFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: PsrReportingSetupFormValues) => void;
};

// PSR reporting setup cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function PsrReportingSetupForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Reporting options">
        <FormField control={control} name="locationWise" label="Location wise" type="checkbox" />
        <FormField control={control} name="manualIncludingMpds" label="Manual including MPDs" type="checkbox" />
        <FormField control={control} name="automatedIncludingMpds" label="Automated including MPDs" type="checkbox" />
        <FormField control={control} name="cutAndPayGsa" label="Cut and pay GSA" type="checkbox" />
        <FormField control={control} name="eTicketPsr" label="E-ticket PSR" type="checkbox" />
      </FormSection>
    </MasterForm>
  );
}
