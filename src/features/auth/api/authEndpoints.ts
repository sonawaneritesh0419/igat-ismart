import { ENDPOINTS } from "@/shared/api";
import type { ApiRequest, LoginRequest } from "@/shared/types";
import type { ChangePasswordValues } from "../types";


// Defines auth requests (URL, method, and body).
// All API URLs are stored only in shared/api/apiEndpoints.ts.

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
  changePassword: (
    values: Pick<ChangePasswordValues, "currentPassword" | "newPassword">,
  ): ApiRequest<typeof values> => ({
    url: ENDPOINTS.authChangePassword,
    method: "POST",
    body: values,
    silent: true,
  }),
};
