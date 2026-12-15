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

// ---- OTP, Forgot / Reset password, My profile ----
export type OtpChannel = "email" | "mobile";

// Details of the OTP sent by the server (the OTP itself is never returned).
export type OtpChallenge = {
  challengeId: string;
  channel: OtpChannel;
  maskedTarget: string; // u***@gmail.com, 99****7578
  expiresInSec: number; // 600 (10 minute)
  resendAfterSec: number; // 60
  attemptsLeft: number; // 3
};

export type ForgotPasswordFormValues = {
  channel: OtpChannel;
  identifier: string;
};

export type ResetPasswordFormValues = {
  newPassword: string;
  confirmPassword: string;
};

export type ProfileFormValues = {
  fullName: string;
  gender: string;
  dateOfBirth: string;
  email: string;
  mobile: string;
  department: string;
  designation: string;
};
