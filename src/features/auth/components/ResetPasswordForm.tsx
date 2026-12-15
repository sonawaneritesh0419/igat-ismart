import { useWatch, type UseFormReturn } from "react-hook-form";
import { KeyRound } from "lucide-react";
import { FormField } from "@/shared/components/common";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import type { ApiError } from "@/shared/types";
import type { ResetPasswordFormValues } from "../types";
import { PasswordRequirements } from "./PasswordRequirements";

type Props = {
  form: UseFormReturn<ResetPasswordFormValues>;
  onSubmit: () => void;
  resetting: boolean;
  error: ApiError | null;
  tokenExpired: boolean;
  onStartOver: () => void;
};

//  Forgot password step 3: Create New Password
export function ResetPasswordForm({ form, onSubmit, resetting, error, tokenExpired, onStartOver }: Props) {
  const { control } = form;
  const newPassword = useWatch({ control, name: "newPassword" });
  const hasFieldErrors = Object.keys(form.formState.errors).length > 0;

  if (tokenExpired) {
    return (
      <div className="flex flex-col gap-4">
        <Alert variant="destructive">
          <AlertDescription>{error?.message ?? "Your reset request has expired. Please request a new OTP."}</AlertDescription>
        </Alert>
        <Button className="h-11 w-full" onClick={onStartOver}>
          Request a new OTP
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="flex flex-col gap-5"
    >
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{hasFieldErrors ? "Please correct the highlighted fields." : error.message}</AlertDescription>
        </Alert>
      )}
      <fieldset disabled={resetting} className="flex flex-col gap-4">
        <FormField control={control} name="newPassword" label="New Password" type="password" placeholder="Enter new password" autoComplete="new-password" required />
        <FormField control={control} name="confirmPassword" label="Confirm New Password" type="password" placeholder="Confirm new password" autoComplete="new-password" required />
        <PasswordRequirements password={newPassword} />
      </fieldset>
      <Button type="submit" className="h-11 w-full" disabled={resetting}>
        <KeyRound />
        {resetting ? "Resetting…" : "Reset Password"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">Your password will be securely updated.</p>
    </form>
  );
}
