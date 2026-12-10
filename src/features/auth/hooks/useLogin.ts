import { useCallback, useState } from "react";
import type { ApiError } from "@/shared/types";
import { clearLogoutReason, login } from "../store/authSlice";
import type { LoginFormValues } from "../types";
import { useAuthDispatch } from "./useAuth";

// Handles login form submission, loading state, and server errors.

export function useLogin() {
  const dispatch = useAuthDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const submit = useCallback(
    async (values: LoginFormValues) => {
      if (loading) return false; // Ignores additional clicks while the request is running.
      setLoading(true);
      setError(null);
      dispatch(clearLogoutReason());
      const result = await dispatch(login(values));
      setLoading(false);
      if (login.rejected.match(result)) {
        setError(result.payload ?? null);
        return false;
      }
      return true;
    },
    [dispatch, loading],
  );

  return { submit, loading, error, clearError: () => setError(null) };
}
