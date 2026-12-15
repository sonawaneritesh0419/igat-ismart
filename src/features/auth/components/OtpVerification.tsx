import { ArrowLeft, Mail, RefreshCw, ShieldCheck, Smartphone } from "lucide-react";
import { Alert, AlertDescription } from "@/shared/components/ui/alert";
import { Button } from "@/shared/components/ui/button";
import { env } from "@/shared/config";
import { formatCountdown, useCountdown } from "../hooks/useCountdown";
import type { useOtpStep } from "../hooks/useOtpStep";
import { OtpInput } from "./OtpInput";

type OtpVerificationProps = {
  otp: ReturnType<typeof useOtpStep<unknown>>;
  onBack: () => void;
  backLabel?: string;
};

const MOCK_OTP_HINT = "123456";

// OTP verification (Forgot Password).
// OTP expires after 10 minutes, allows 3 attempts, and can be resent after 60 seconds (as specified by the server).
export function OtpVerification({ otp, onBack, backLabel = "Back" }: OtpVerificationProps) {
  const { challenge } = otp;
  const expiresIn = useCountdown(challenge?.expiresInSec ?? 0, otp.startedAt);
  const resendIn = useCountdown(challenge?.resendAfterSec ?? 0, otp.startedAt);
  if (!challenge) return null;

  const expired = expiresIn <= 0;
  const blocked = otp.locked || expired;
  const busy = otp.verifying || otp.resending;

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void otp.submitOtp();
      }}
      className="flex flex-col gap-5"
    >
      <div className="flex items-center gap-3 rounded-lg border bg-muted/40 p-3 text-sm">
        {challenge.channel === "email" ? <Mail className="size-5 shrink-0" aria-hidden="true" /> : <Smartphone className="size-5 shrink-0" aria-hidden="true" />}
        <p>
          OTP sent to your {challenge.channel === "email" ? "email" : "mobile"}{" "}
          <strong className="font-semibold">{challenge.maskedTarget}</strong>
        </p>
      </div>

      {otp.notice && !otp.error && (
        <Alert>
          <AlertDescription>{otp.notice}</AlertDescription>
        </Alert>
      )}
      {otp.error && (
        <Alert variant="destructive">
          <AlertDescription>{otp.error.message}</AlertDescription>
        </Alert>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="otp-0" className="text-sm font-medium">
          Enter 6-Digit OTP
        </label>
        <OtpInput value={otp.otp} onChange={otp.setOtp} disabled={busy || blocked} invalid={!!otp.error && !blocked} />
        <p className="text-xs text-muted-foreground" aria-live="polite">
          {expired ? "OTP has expired. Please request a new OTP." : `OTP expires in ${formatCountdown(expiresIn)} minutes.`}
          {!expired && !otp.locked && !otp.error && ` Maximum ${challenge.attemptsLeft} attempts.`}
        </p>
        {env.useMock && (
          <p className="text-xs text-muted-foreground">Mock mode: use OTP {MOCK_OTP_HINT}.</p>
        )}
      </div>

      <Button type="submit" className="h-11 w-full" disabled={busy || blocked || otp.otp.length !== 6}>
        <ShieldCheck />
        {otp.verifying ? "Verifying…" : "Verify OTP"}
      </Button>

      <div className="flex flex-col gap-2 text-center text-sm">
        <p className="text-muted-foreground">Didn&apos;t receive OTP?</p>
        <Button
          type="button"
          variant="outline"
          className="h-10 w-full"
          disabled={busy || resendIn > 0}
          onClick={() => void otp.resendOtp()}
        >
          <RefreshCw />
          {otp.resending ? "Sending…" : resendIn > 0 ? `Resend OTP in ${resendIn}s` : "Resend OTP"}
        </Button>
      </div>

      <Button type="button" variant="outline" className="h-10 w-full" disabled={busy} onClick={onBack}>
        <ArrowLeft />
        {backLabel}
      </Button>
    </form>
  );
}
