import type { AuthUser } from "@/shared/types";

// Login status:
// - restoring: Checking the previous session after page reload.
// - authenticated: User is logged in.
// - unauthenticated: User is not logged in.

export type AuthStatus = "restoring" | "authenticated" | "unauthenticated";

// Reason for logout, used to show a message on the Login page.
export type LogoutReason = "manual" | "expired" | "idle" | "password-changed" | "other-tab";

export type AuthState = {
  status: AuthStatus;
  user: AuthUser | null;
  permissions: string[];
  financialYear: string | null;
  location: string | null;
  logoutReason: LogoutReason | null;
};

export type LoginFormValues = {
  userName: string;
  password: string;
  financialYear: string;
};

export type ChangePasswordValues = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
};
