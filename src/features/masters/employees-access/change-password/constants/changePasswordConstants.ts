import { pageMetaFromRoute } from "@/shared/components/common";
import type { ChangePasswordFormValues } from "../types/changePassword.types";

export const ROUTE_ID = "masters.change-password";

export const pageMeta = pageMetaFromRoute(
  ROUTE_ID,
  "Update your account password securely. After the change, every session signs out and you sign in again.",
);

export const FORM_ID = "change-password-form";

export const defaultValues: ChangePasswordFormValues = { currentPassword: "", newPassword: "", confirmPassword: "" };
