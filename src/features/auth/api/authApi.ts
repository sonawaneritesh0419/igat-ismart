import { apiClient } from "@/shared/api";
import type { ApiRequest, AuthUser, LoginRequest, LoginResponse, UserProfile } from "@/shared/types";
import type { ChangePasswordValues, ForgotPasswordFormValues, OtpChallenge } from "../types";
import { tokenStorage } from "../utils/tokenStorage";
import { authEndpoints } from "./authEndpoints";

// Auth API calls are also used outside React (Redux thunks and apiClient refresh).
// So, they use apiClient directly instead of useApi.
// Token handling, error handling, and mock responses are all managed by apiClient.

type RefreshResponse = { accessToken: string; expiresIn: number };

async function send<T>(request: ApiRequest): Promise<T> {
  const response = await apiClient.request<T>({
    url: request.url,
    method: request.method,
    data: request.body,
    silent: request.silent,
  });
  return response.data;
}

export const authApi = {
  login: (body: LoginRequest) => send<LoginResponse>(authEndpoints.login(body)),
  refresh: () => send<RefreshResponse>(authEndpoints.refresh()),
  me: () => send<AuthUser>(authEndpoints.me()),
  logout: () => send<null>(authEndpoints.logout()),
  changePassword: (values: ChangePasswordValues) => send<null>(authEndpoints.changePassword(values)),

  // Forgot / Reset Password (the server response is generic).
  forgotPassword: (values: ForgotPasswordFormValues) =>
    send<OtpChallenge & { message?: string }>(authEndpoints.forgotPassword(values)),
  verifyResetOtp: (challengeId: string, otp: string) =>
    send<{ resetToken: string }>(authEndpoints.verifyResetOtp(challengeId, otp)),
  resendResetOtp: (challengeId: string) => send<OtpChallenge>(authEndpoints.resendResetOtp(challengeId)),
  resetPassword: (resetToken: string, newPassword: string, confirmPassword: string) =>
    send<null>(authEndpoints.resetPassword(resetToken, newPassword, confirmPassword)),

  // My profile
  profile: () => send<UserProfile>(authEndpoints.profile()),
  updateProfile: (values: Omit<UserProfile, "employeeId">) => send<UserProfile>(authEndpoints.updateProfile(values)),
};

// Used by apiClient after a 401 response: Gets a new access token and stores it in memory.
export async function refreshAccessToken(): Promise<string> {
  const { accessToken, expiresIn } = await authApi.refresh();
  tokenStorage.set(accessToken, expiresIn);
  return accessToken;
}
