import { useCallback, useEffect, useRef, useState } from "react";

const ACTIVITY_EVENTS = ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "wheel"];
const WARNING_SECONDS = 60;

// Idle timeout: Shows a warning if there is no mouse or keyboard activity.
// If the 60-second countdown ends, onTimeout is called (logout).

export function useIdleTimeout(options: {
  enabled: boolean;
  idleMinutes: number;
  onTimeout: () => void;
}) {
  const { enabled, idleMinutes, onTimeout } = options;
  const [warningOpen, setWarningOpen] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(WARNING_SECONDS);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onTimeoutRef = useRef(onTimeout);

  useEffect(() => {
    onTimeoutRef.current = onTimeout;
  }, [onTimeout]);

  const startIdleTimer = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      setSecondsLeft(WARNING_SECONDS);
      setWarningOpen(true);
    }, idleMinutes * 60 * 1000);
  }, [idleMinutes]);

  // Restarts the idle timer when the user is active, unless the warning is already open.

  useEffect(() => {
    if (!enabled || warningOpen) return;
    startIdleTimer();
    let last = 0;
    const onActivity = () => {
      const now = Date.now();
      if (now - last < 1000) return; // Runs once per second.
      last = now;
      startIdleTimer();
    };
    ACTIVITY_EVENTS.forEach((name) => window.addEventListener(name, onActivity, { passive: true }));
    return () => {
      ACTIVITY_EVENTS.forEach((name) => window.removeEventListener(name, onActivity));
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [enabled, warningOpen, startIdleTimer]);

  // Updates the warning countdown using the actual time, even when the tab is in the background.

  useEffect(() => {
    if (!warningOpen) return;
    const startedAt = Date.now();
    const interval = setInterval(() => {
      const left = WARNING_SECONDS - Math.floor((Date.now() - startedAt) / 1000);
      if (left <= 0) {
        clearInterval(interval);
        setWarningOpen(false);
        onTimeoutRef.current();
      } else {
        setSecondsLeft(left);
      }
    }, 250);
    return () => clearInterval(interval);
  }, [warningOpen]);

  const staySignedIn = useCallback(() => {
    setWarningOpen(false);
    setSecondsLeft(WARNING_SECONDS);
  }, []);

  return { warningOpen: enabled && warningOpen, secondsLeft, staySignedIn };
}
