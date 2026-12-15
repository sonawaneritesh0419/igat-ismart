import { useCallback, useState } from "react";
import { toApiError } from "@/shared/api";
import type { ApiError } from "@/shared/types";
import { authApi } from "../api/authApi";
import { logout } from "../store/authSlice";
import type { ChangePasswordValues } from "../types";
import { useAuthDispatch } from "./useAuth";


// When the password changes, all sessions are signed out, and the user must log in again.
// This hook will be used by the Change Password page (Masters > Employees & Access).

export function useChangePassword() {
  const dispatch = useAuthDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const submit = useCallback(
    async (values: ChangePasswordValues) => {
      if (loading) return null;
      setLoading(true);
      setError(null);
      try {
        await authApi.changePassword(values);
        await dispatch(logout("password-changed"));
        return null;
      } catch (caught) {
        // Returns the error so the screen can display field errors below the respective fields.
        const apiError = toApiError(caught);
        setError(apiError);
        return apiError;
      } finally {
        setLoading(false);
      }
    },
    [dispatch, loading],
  );

  return { submit, loading, error };
}
