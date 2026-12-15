import { useForgotPassword } from "../hooks/useForgotPassword";
import { AccountResult } from "./AccountResult";
import { AuthPageLayout } from "./AuthPageLayout";
import { ForgotPasswordRequestForm } from "./ForgotPasswordRequestForm";
import { OtpVerification } from "./OtpVerification";
import { ResetPasswordForm } from "./ResetPasswordForm";

const STEP_COPY = {
  request: {
    title: "Forgot Password?",
    description: "Choose how you'd like to receive your OTP to reset your password.",
  },
  verify: { title: "Verify OTP", description: "Enter the 6-digit OTP sent to your registered Email / Mobile." },
  reset: { title: "Create New Password", description: "Set a strong password for your IGAT account." },
  done: {
    title: "Password Changed!",
    description:
      "Your password has been reset successfully. You can now log in to your IGAT account using your new password.",
  },
} as const;

const STEP_NUMBER = { request: 1, verify: 2, reset: 3, done: 4 } as const;

// Forgot Password (single page): Send OTP -> Verify OTP -> Reset Password -> Success -> Login
export function ForgotPasswordScreen() {
  const forgot = useForgotPassword();
  const copy = STEP_COPY[forgot.step];

  return (
    <AuthPageLayout title={copy.title} description={copy.description}>
      <p className="mb-4 text-xs text-muted-foreground" aria-live="polite">
        Step {STEP_NUMBER[forgot.step]} of 4
      </p>

      {forgot.step === "request" && (
        <ForgotPasswordRequestForm
          form={forgot.requestForm}
          onSubmit={forgot.sendOtp}
          sending={forgot.sending}
          error={forgot.requestError}
        />
      )}

      {forgot.step === "verify" && <OtpVerification otp={forgot.otp} onBack={forgot.startOver} />}

      {forgot.step === "reset" && (
        <ResetPasswordForm
          form={forgot.resetForm}
          onSubmit={forgot.submitReset}
          resetting={forgot.resetting}
          error={forgot.resetError}
          tokenExpired={forgot.resetTokenExpired}
          onStartOver={forgot.startOver}
        />
      )}

      {forgot.step === "done" && (
        <AccountResult
          title="Account Security Updated"
          message="Your new password is active. Please use it for your next login."
          detailTitle="Signed out everywhere"
          detail="For your security, all existing sessions were signed out."
        >
          <p className="text-center text-sm text-muted-foreground">Thank you for using IGAT.</p>
        </AccountResult>
      )}
    </AuthPageLayout>
  );
}
