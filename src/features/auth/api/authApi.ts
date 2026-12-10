import { apiClient } from "@/shared/api";
import type { ApiRequest, AuthUser, LoginRequest, LoginResponse } from "@/shared/types";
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
  changePassword: (currentPassword: string, newPassword: string) =>
    send<null>(authEndpoints.changePassword({ currentPassword, newPassword })),
};

// apiClient uses this to get a new access token after a 401 error and stores it in memory.
export async function refreshAccessToken(): Promise<string> {
  const { accessToken, expiresIn } = await authApi.refresh();
  tokenStorage.set(accessToken, expiresIn);
  return accessToken;
}
