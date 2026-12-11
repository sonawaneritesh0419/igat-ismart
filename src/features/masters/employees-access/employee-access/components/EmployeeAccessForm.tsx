import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID, PERMISSION_OPTIONS } from "../constants/employeeAccessConstants";
import type { EmployeeAccessFormValues, EmployeeAccessLookups } from "../types/employeeAccess.types";

type Props = {
  form: UseFormReturn<EmployeeAccessFormValues>;
  lookups: EmployeeAccessLookups;
  disabled?: boolean;
  onValidSubmit: (values: EmployeeAccessFormValues) => void;
};

// Employee access cha form (doc section 8, MasterForm): fields 3 / 2 / 1 columns madhe.
// VALIDATION: Phase 8 pasun band (nantar zod niyam lavaycha).
export function EmployeeAccessForm({ form, lookups, disabled, onValidSubmit }: Props) {
  const { control } = form;

  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Employee details">
        <FormField control={control} name="employeeCode" label="Employee code" />
        <FormField control={control} name="employeeName" label="Employee name" />
        <FormField control={control} name="designation" label="Designation" />
        <FormField control={control} name="location" label="Location" type="select" options={lookups.locations.options} loading={lookups.locations.loading} />
        <FormField control={control} name="reportingTo" label="Reporting to" type="select" options={lookups.employees.options} loading={lookups.employees.loading} />
        <FormField control={control} name="email" label="Email" />
        <FormField control={control} name="backLogDays" label="Back log days" type="number" />
      </FormSection>
      <FormSection title="Access">
        <FormField control={control} name="airlinesAccess" label="Airlines access" type="checkbox" />
        <FormField control={control} name="cargoAccess" label="Cargo access" type="checkbox" />
        <FormField control={control} name="featurePermissions" label="Feature permissions" type="multiselect" options={PERMISSION_OPTIONS} wide />
      </FormSection>
    </MasterForm>
  );
}
