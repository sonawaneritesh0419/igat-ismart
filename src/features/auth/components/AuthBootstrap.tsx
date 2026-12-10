import { useEffect, type ReactNode } from "react";
import { LoadingSpinner } from "@/shared/components/common";
import { useStore } from "react-redux";
import { useAuth, useAuthDispatch } from "../hooks/useAuth";
import { logout, restoreSession } from "../store/authSlice";
import type { AuthState } from "../types";
import { listenForLogout } from "../utils/authBroadcast";

// Restores the previous session when the app starts.
// Shows a full-screen spinner while loading. Do not redirect to login during this time.

export function AuthBootstrap({ children }: { children: ReactNode }) {
  const dispatch = useAuthDispatch();
  const store = useStore<{ auth: AuthState }>();
  const { isRestoring } = useAuth();

  useEffect(() => {
    void dispatch(restoreSession());
  }, [dispatch]);

  // Logs out this tab when the user logs out from another tab.
  useEffect(
    () =>
      listenForLogout(() => {
        if (store.getState().auth.status === "authenticated") void dispatch(logout("other-tab"));
      }),
    [dispatch, store],
  );

  if (isRestoring) return <LoadingSpinner fullScreen label="Restoring your session…" />;
  return <>{children}</>;
}
