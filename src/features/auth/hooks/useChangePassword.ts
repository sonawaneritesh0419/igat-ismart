import { useCallback, useState } from "react";
import { toApiError } from "@/shared/api";
import type { ApiError } from "@/shared/types";
import { authApi } from "../api/authApi";
import { logout } from "../store/authSlice";
import type { ChangePasswordValues } from "../types";
import { useAuthDispatch } from "./useAuth";


// All sessions end when the password changes, and the user must log in again.
// The Change Password page (Masters > Employees & Access) will use this hook.

export function useChangePassword() {
  const dispatch = useAuthDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);

  const submit = useCallback(
    async (values: ChangePasswordValues) => {
      if (loading) return false;
      setLoading(true);
      setError(null);
      try {
        await authApi.changePassword(values.currentPassword, values.newPassword);
        await dispatch(logout("password-changed"));
        return true;
      } catch (caught) {
        setError(toApiError(caught));
        return false;
      } finally {
        setLoading(false);
      }
    },
    [dispatch, loading],
  );

  return { submit, loading, error };
}
