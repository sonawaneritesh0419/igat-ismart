import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, LoginRequest, UserProfile } from "@/shared/types";
import type { ChangePasswordValues, ForgotPasswordFormValues } from "../types";

// Auth requests: What to call (URL, method, and body).
// URL strings are maintained only in shared/api/apiEndpoints.ts.
// silent: true -> Do not show a global toast; the form displays its own message.
export const authEndpoints = {
  login: (body: LoginRequest): ApiRequest<LoginRequest> => ({
    url: ENDPOINTS.authLogin,
    method: "POST",
    body,
    silent: true, // The login form displays the error message for an incorrect password.
  }),
  refresh: (): ApiRequest => ({ url: ENDPOINTS.authRefresh, method: "POST", silent: true }),
  me: (): ApiRequest => ({ url: ENDPOINTS.authMe, method: "GET", silent: true }),
  logout: (): ApiRequest => ({ url: ENDPOINTS.authLogout, method: "POST", silent: true }),
  // Sends confirmPassword as well (the server checks whether New and Confirm match).
  changePassword: (values: ChangePasswordValues): ApiRequest<ChangePasswordValues> => ({
    url: ENDPOINTS.authChangePassword,
    method: "POST",
    body: values,
    silent: true,
  }),

  // ---- Forgot / reset password ----
  forgotPassword: (values: ForgotPasswordFormValues): ApiRequest<ForgotPasswordFormValues> => ({
    url: ENDPOINTS.authForgotPassword,
    method: "POST",
    body: values,
    silent: true,
  }),
  verifyResetOtp: (challengeId: string, otp: string): ApiRequest => ({
    url: ENDPOINTS.authForgotVerifyOtp,
    method: "POST",
    body: { challengeId, otp },
    silent: true,
  }),
  resendResetOtp: (challengeId: string): ApiRequest => ({
    url: ENDPOINTS.authForgotResendOtp,
    method: "POST",
    body: { challengeId },
    silent: true,
  }),
  resetPassword: (resetToken: string, newPassword: string, confirmPassword: string): ApiRequest => ({
    url: ENDPOINTS.authResetPassword,
    method: "POST",
    body: { resetToken, newPassword, confirmPassword },
    silent: true,
  }),

  // ---- My profile ----
  profile: (): ApiRequest => ({ url: ENDPOINTS.authProfile, method: "GET", silent: true }),
  updateProfile: (values: Omit<UserProfile, "employeeId">): ApiRequest => ({
    url: ENDPOINTS.authProfile,
    method: "PUT",
    body: values,
    silent: true,
  }),
};
