import { useForm } from "react-hook-form";
import { useChangePassword } from "@/features/auth";
import { applyFieldErrors } from "@/shared/utils";
import { defaultValues } from "../constants/changePasswordConstants";
import type { ChangePasswordFormValues } from "../types/changePassword.types";

// Changes the password and signs out all sessions (auth feature hook).
// VALIDATION: Client-side validation has been disabled since The server checks the rules
// (current password, password requirements, New = Confirm, and preventing reuse of the old password)
// and returns field errors.
export function useChangePasswordScreen() {
  const form = useForm<ChangePasswordFormValues>({ defaultValues });
  const changePassword = useChangePassword();
  return {
    form,
    saving: changePassword.loading,
    error: changePassword.error,
    submit: async (values: ChangePasswordFormValues) => {
      form.clearErrors();
      const error = await changePassword.submit(values);
      if (error) applyFieldErrors(form.setError, error.fieldErrors);
    },
  };
}
