import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";
import { logout, selectAuth } from "../store/authSlice";
import type { AuthState, LogoutReason } from "../types";


// Defined here to avoid circular imports from features/auth to app/store.

export type AuthDispatch = ThunkDispatch<{ auth: AuthState }, unknown, UnknownAction>;
export const useAuthDispatch = useDispatch.withTypes<AuthDispatch>();

// Use this hook across the app to access login details and log out.

export function useAuth() {
  const auth = useSelector(selectAuth);
  const dispatch = useAuthDispatch();

  const signOut = useCallback(
    (reason: LogoutReason = "manual") => dispatch(logout(reason)),
    [dispatch],
  );

  return {
    status: auth.status,
    isAuthenticated: auth.status === "authenticated",
    isRestoring: auth.status === "restoring",
    user: auth.user,
    permissions: auth.permissions,
    financialYear: auth.financialYear,
    location: auth.location,
    logoutReason: auth.logoutReason,
    signOut,
  };
}
