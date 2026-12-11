import type { UseFormReturn } from "react-hook-form";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/changePasswordConstants";
import type { ChangePasswordFormValues } from "../types/changePassword.types";

type Props = {
  form: UseFormReturn<ChangePasswordFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: ChangePasswordFormValues) => void;
};

export function ChangePasswordForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;
  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Password">
        <FormField control={control} name="currentPassword" label="Current password" type="password" autoComplete="current-password" />
        <FormField control={control} name="newPassword" label="New password" type="password" autoComplete="new-password" />
        <FormField control={control} name="confirmPassword" label="Confirm password" type="password" autoComplete="new-password" />
      </FormSection>
    </MasterForm>
  );
}
