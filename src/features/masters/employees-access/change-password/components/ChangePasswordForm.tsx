import { useWatch, type UseFormReturn } from "react-hook-form";
import { PasswordRequirements } from "@/features/auth";
import { FormField, FormSection, MasterForm } from "@/shared/components/common";
import { FORM_ID } from "../constants/changePasswordConstants";
import type { ChangePasswordFormValues } from "../types/changePassword.types";

type Props = {
  form: UseFormReturn<ChangePasswordFormValues>;
  disabled?: boolean;
  onValidSubmit: (values: ChangePasswordFormValues) => void;
};

// Change Password (Current, New, Confirm New) + Password Requirements
export function ChangePasswordForm({ form, disabled, onValidSubmit }: Props) {
  const { control } = form;
  const newPassword = useWatch({ control, name: "newPassword" });
  return (
    <MasterForm form={form} formId={FORM_ID} onValidSubmit={onValidSubmit} disabled={disabled}>
      <FormSection title="Password">
        <FormField control={control} name="currentPassword" label="Current Password" type="password" autoComplete="current-password" required />
        <FormField control={control} name="newPassword" label="New Password" type="password" autoComplete="new-password" required />
        <FormField control={control} name="confirmPassword" label="Confirm New Password" type="password" autoComplete="new-password" required />
        <PasswordRequirements password={newPassword} className="col-span-full" />
      </FormSection>
    </MasterForm>
  );
}
