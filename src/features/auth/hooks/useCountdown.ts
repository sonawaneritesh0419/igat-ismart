import { useEffect, useState } from "react";

// Countdown for OTP expiry (10 minutes) and Resend cooldown (60 seconds).
// startedAt = The time the OTP was received (ms). When a new OTP arrives, startedAt changes and the countdown restarts.
export function useCountdown(seconds: number, startedAt: number): number {
  const [now, setNow] = useState(() => Date.now());
  const remaining = Math.min(seconds, Math.max(0, Math.ceil((startedAt + seconds * 1000 - now) / 1000)));
  const running = remaining > 0;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [running, startedAt]);

  return remaining;
}

// 600 -> "10:00"
export function formatCountdown(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}
