import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { applyFieldErrors } from "@/shared/utils";
import { authApi } from "../api/authApi";
import type { ForgotPasswordFormValues, ResetPasswordFormValues } from "../types";
import { useAuthAction } from "./useAuthAction";
import { useOtpStep } from "./useOtpStep";

export type ForgotPasswordStep = "request" | "verify" | "reset" | "done";

// Forgot Password flow (single page, Email OTP or Mobile OTP)
// 1. Email / Mobile + Send OTP  2. Verify OTP  3. New Password  4. Success -> Login
// - The server response is generic; it does not reveal whether the account exists.
// - The reset token is stored only in memory (not in the URL or storage) and can be used only once.
export function useForgotPassword() {
  const [step, setStep] = useState<ForgotPasswordStep>("request");
  const [resetToken, setResetToken] = useState<string | null>(null);
  const requestForm = useForm<ForgotPasswordFormValues>({ defaultValues: { channel: "email", identifier: "" } });
  const resetForm = useForm<ResetPasswordFormValues>({ defaultValues: { newPassword: "", confirmPassword: "" } });
  const requestAction = useAuthAction();
  const resetAction = useAuthAction();

  const otp = useOtpStep({
    verify: authApi.verifyResetOtp,
    resend: authApi.resendResetOtp,
    onVerified: (data: { resetToken: string }) => {
      setResetToken(data.resetToken);
      setStep("reset");
    },
  });

  const sendOtp = requestForm.handleSubmit(async (values) => {
    const result = await requestAction.run(() => authApi.forgotPassword(values));
    if (!result.ok) {
      applyFieldErrors(requestForm.setError, result.error.fieldErrors);
      return;
    }
    otp.start(result.data);
    setStep("verify");
  });

  const submitReset = resetForm.handleSubmit(async (values) => {
    if (!resetToken) return;
    const result = await resetAction.run(() =>
      authApi.resetPassword(resetToken, values.newPassword, values.confirmPassword),
    );
    if (!result.ok) {
      applyFieldErrors(resetForm.setError, result.error.fieldErrors);
      // Token expired: Start over from the beginning.
      if (result.error.status === 410) setResetToken(null);
      return;
    }
    setResetToken(null);
    resetForm.reset({ newPassword: "", confirmPassword: "" });
    setStep("done");
  });

  const startOver = useCallback(() => {
    setResetToken(null);
    resetForm.reset({ newPassword: "", confirmPassword: "" });
    setStep("request");
  }, [resetForm]);

  return {
    step,
    requestForm,
    sendOtp,
    sending: requestAction.loading,
    requestError: requestAction.error,
    otp,
    resetForm,
    submitReset,
    resetting: resetAction.loading,
    resetError: resetAction.error,
    resetTokenExpired: step === "reset" && !resetToken,
    startOver,
  };
}
