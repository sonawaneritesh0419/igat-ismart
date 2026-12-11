import { useForm } from "react-hook-form";
import { useChangePassword } from "@/features/auth";
import { defaultValues } from "../constants/changePasswordConstants";
import type { ChangePasswordFormValues } from "../types/changePassword.types";

// Password badalto aani sagle sessions band karto (auth feature cha hook, doc section 18).
// VALIDATION: Phase 8 pasun band (New = Confirm password, strength niyam nantar).
export function useChangePasswordScreen() {
  const form = useForm<ChangePasswordFormValues>({ defaultValues });
  const changePassword = useChangePassword();
  return {
    form,
    saving: changePassword.loading,
    error: changePassword.error,
    submit: (values: ChangePasswordFormValues) => void changePassword.submit(values),
  };
}
