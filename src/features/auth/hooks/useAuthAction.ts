import { useCallback, useRef, useState } from "react";
import { toApiError } from "@/shared/api";
import type { ApiError } from "@/shared/types";

// ok: true -> data; ok: false -> error (uses a single shape because strict mode is disabled in tsconfig).
export type AuthActionResult<T> = { ok: boolean; data: T | null; error: ApiError | null };

// Small helper for account pages (OTP, Forgot Password, Profile):
// Handles one API call, loading, and errors. Prevents a second call on double-click.
export function useAuthAction() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const busy = useRef(false);

  const run = useCallback(async <T,>(call: () => Promise<T>): Promise<AuthActionResult<T>> => {
    if (busy.current) {
      return { ok: false, data: null, error: { status: null, message: "", fieldErrors: {}, requestId: null, cancelled: true } };
    }
    busy.current = true;
    setLoading(true);
    setError(null);
    try {
      return { ok: true, data: await call(), error: null };
    } catch (caught) {
      const apiError = toApiError(caught);
      if (!apiError.cancelled) setError(apiError);
      return { ok: false, data: null, error: apiError };
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return { run, loading, error, clearError };
}
