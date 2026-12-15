import { beforeEach, describe, expect, it, vi } from "vitest";

const toastError = vi.hoisted(() => vi.fn());
vi.mock("sonner", () => ({ toast: { error: toastError, info: vi.fn(), success: vi.fn() } }));

import { apiClient, configureApiAuth, goesToRealServer, moduleBaseUrl, toApiError } from "./apiClient";
import { ENDPOINTS } from "./apiEndpoints";

beforeEach(() => toastError.mockReset());

// apiClient + mock adapter (doc section 9 aani 11): interceptors mock mode madhe suddha chaltat
describe("apiClient", () => {
  it("GET returns data and sends a request id", async () => {
    const response = await apiClient.get(ENDPOINTS.airlines);
    expect(response.status).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
    expect(response.config.headers["X-Request-Id"]).toBeTruthy();
  });

  it("204 becomes null", async () => {
    const response = await apiClient.post(ENDPOINTS.authLogout);
    expect(response.status).toBe(204);
    expect(response.data).toBeNull();
  });

  it("wrong login gives the 401 error shape, no toast", async () => {
    const error = toApiError(await apiClient.post(ENDPOINTS.authLogin, { userName: "admin", password: "x" }).catch((e) => e));
    expect(error.status).toBe(401);
    expect(error.message).toBe("Invalid user name or password.");
    expect(toastError).not.toHaveBeenCalled();
  });

  it("500 shows a toast with the request id; silent shows nothing", async () => {
    await apiClient.get("/__mock__/error/500").catch(() => {});
    expect(toastError).toHaveBeenCalledTimes(1);
    expect(String(toastError.mock.calls[0][0])).toMatch(/Request ID/);
    await apiClient.get("/__mock__/error/500", { silent: true }).catch(() => {});
    expect(toastError).toHaveBeenCalledTimes(1);
  });

  it("403 shows a toast; 404 and 422 do not (the screen shows them)", async () => {
    await apiClient.get("/__mock__/error/403").catch(() => {});
    expect(toastError).toHaveBeenCalledTimes(1);
    await apiClient.get("/__mock__/error/404").catch(() => {});
    await apiClient.get("/__mock__/error/422").catch(() => {});
    expect(toastError).toHaveBeenCalledTimes(1);
  });

  it("reads 422 field errors", async () => {
    const login = await apiClient.post(ENDPOINTS.authLogin, { userName: "admin", password: "demo123" });
    const error = toApiError(
      await apiClient
        .post(ENDPOINTS.authChangePassword, { currentPassword: "bad", newPassword: "Strong@123", confirmPassword: "Strong@123" }, { headers: { Authorization: `Bearer ${login.data.accessToken}` } })
        .catch((e) => e),
    );
    expect(error.status).toBe(422);
    expect(error.fieldErrors).toEqual({ currentPassword: "Current password is not correct." });
  });

  it("401: one refresh for parallel calls, then both retry and succeed", async () => {
    await apiClient.post(ENDPOINTS.authLogin, { userName: "admin", password: "demo123" });
    let token: string | null = "expired";
    const refresh = vi.fn(async () => {
      const response = await apiClient.post(ENDPOINTS.authRefresh);
      token = response.data.accessToken as string;
      return token;
    });
    const expired = vi.fn();
    configureApiAuth({ getAccessToken: () => token, refreshAccessToken: refresh, onSessionExpired: expired });
    const [a, b] = await Promise.all([apiClient.get(ENDPOINTS.authMe), apiClient.get(ENDPOINTS.authMe)]);
    expect(a.data.userName).toBe("admin");
    expect(b.status).toBe(200);
    expect(refresh).toHaveBeenCalledTimes(1);
    expect(expired).not.toHaveBeenCalled();
  });

  it("refresh fails: session expired is reported", async () => {
    const expired = vi.fn();
    configureApiAuth({
      getAccessToken: () => "expired",
      refreshAccessToken: async () => {
        throw new Error("no");
      },
      onSessionExpired: expired,
    });
    const error = toApiError(await apiClient.get(ENDPOINTS.authMe).catch((e) => e));
    expect(error.status).toBe(401);
    expect(expired).toHaveBeenCalledTimes(1);
  });
});

describe("mock tools (Phase 11)", () => {
  it("ismart-mock-fail and ismart-mock-empty change GET answers", async () => {
    localStorage.setItem("ismart-mock-fail", "lookups/banks");
    expect(toApiError(await apiClient.get(ENDPOINTS.banks, { silent: true }).catch((e) => e)).status).toBe(500);
    localStorage.removeItem("ismart-mock-fail");
    localStorage.setItem("ismart-mock-empty", "lookups/banks");
    expect((await apiClient.get(ENDPOINTS.banks)).data).toEqual([]);
  });
});

describe("real API switch (Phase 12, VITE_MOCK_REAL_PATHS)", () => {
  it("matches whole path parts only", () => {
    const real = ["/auth", "/lookups/airlines"];
    expect(goesToRealServer("/auth/login", real)).toBe(true);
    expect(goesToRealServer("/lookups/airlines", real)).toBe(true);
    expect(goesToRealServer("/lookups/airlines-extra", real)).toBe(false);
    expect(goesToRealServer("/authors", real)).toBe(false);
    expect(goesToRealServer("https://api.example.com/auth/me", real)).toBe(true);
    expect(goesToRealServer("/menu", [])).toBe(false);
  });
});

// Phase 14: module-wise server (VITE_API_BASE_URL_<MODULE>)
describe("moduleBaseUrl", () => {
  const urls = { airlines: "https://air.example.com/api", cargo: "", "cab-service": "", masters: "" };

  it("uses the module's own server when one is set", () => {
    expect(moduleBaseUrl("airlines", urls)).toBe("https://air.example.com/api");
  });

  it("falls back to the common server when the module has none or no module is given", () => {
    expect(moduleBaseUrl("cargo", urls)).toBeUndefined();
    expect(moduleBaseUrl(undefined, urls)).toBeUndefined();
  });
});
