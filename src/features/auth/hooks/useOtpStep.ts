import { useCallback, useState } from "react";
import type { ApiError } from "@/shared/types";
import type { OtpChallenge } from "../types";
import { useAuthAction } from "./useAuthAction";

//  OTP step logic (Forgot Password; can also be reused for other OTP flows later).
// - Verify: 6 digits; on incorrect OTP, the server reduces the remaining attempts; after 3 incorrect attempts, the user is locked out (request a new OTP).
// - Resend: Allowed only after the server-provided cooldown; a new OTP gets a fresh expiry time and 3 attempts.
export function useOtpStep<TVerify>({
  verify,
  resend,
  onVerified,
}: {
  verify: (challengeId: string, otp: string) => Promise<TVerify>;
  resend: (challengeId: string) => Promise<OtpChallenge>;
  onVerified: (data: TVerify) => void;
}) {
  const [challenge, setChallenge] = useState<OtpChallenge | null>(null);
  // Time when the OTP was received: expiry and resend countdowns start from this time (server-provided seconds + this timestamp).
  const [startedAt, setStartedAt] = useState(0);
  const [otp, setOtp] = useState("");
  const [locked, setLocked] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const verifyAction = useAuthAction();
  const resendAction = useAuthAction();

  const start = useCallback((next: OtpChallenge) => {
    setChallenge(next);
    setStartedAt(Date.now());
    setOtp("");
    setLocked(false);
    setNotice(null);
  }, []);

  const submitOtp = useCallback(async () => {
    if (!challenge || otp.length !== 6 || locked) return;
    const result = await verifyAction.run(() => verify(challenge.challengeId, otp));
    if (result.ok) {
      onVerified(result.data);
      return;
    }
    setOtp("");
    // 429: 3 incorrect attempts or 410: OTP expired. Cannot continue without requesting a new OTP.
    if (result.error.status === 429 || result.error.status === 410) setLocked(true);
  }, [challenge, locked, onVerified, otp, verify, verifyAction]);

  const resendOtp = useCallback(
    async () => {
      if (!challenge) return;
      const result = await resendAction.run(() => resend(challenge.challengeId));
      if (result.ok) {
        start(result.data);
        verifyAction.clearError();
        setNotice(`A new OTP has been sent to ${result.data.maskedTarget}.`);
      }
    },
    [challenge, resend, resendAction, start, verifyAction],
  );

  const error: ApiError | null = resendAction.error ?? verifyAction.error;

  return {
    challenge,
    startedAt,
    start,
    otp,
    setOtp,
    locked,
    notice,
    error,
    verifying: verifyAction.loading,
    resending: resendAction.loading,
    submitOtp,
    resendOtp,
  };
}
