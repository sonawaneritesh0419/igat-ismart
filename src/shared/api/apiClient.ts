import axios, {
  AxiosError,
  AxiosHeaders,
  type AxiosAdapter,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { toast } from "sonner";
import { env } from "@/shared/config";
import { MESSAGES } from "@/shared/constants";
import type { ApiError, ApiFieldErrors, ApiModule } from "@/shared/types";
import { AUTH_NO_REFRESH_URLS } from "./apiEndpoints";

// =====================================================================
// apiClient: A single Axios instance is used across the entire app.
// Token handling, request IDs, error handling, 204 responses, and 401 token refresh
// are managed here. Screens do not handle these operations separately.
// =====================================================================

declare module "axios" {
  interface AxiosRequestConfig {
    // true: The page handles and displays the error itself, so no global toast is needed.
    silent?: boolean;
    // Prevents retrying a request more than once after a 401 error.
    _retried?: boolean;
    //  The module associated with this API call (useAirlinesApi, useCargoApi...).
    // If the module has its own server URL configured in .env, that URL is used.
    module?: ApiModule;
  }
}

// ---- Auth hooks: Connected from main.tsx ----
// shared/ cannot import features/ (doc section 4, rule 1),
// so auth functions are injected/passed from outside.

type AuthBridge = {
  getAccessToken: () => string | null;
  refreshAccessToken: () => Promise<string>; // Returns a new token; throws an error if it fails.
  onSessionExpired: () => void;  // Logs out and redirects to /login.
};

let authBridge: AuthBridge | null = null;

export function configureApiAuth(bridge: AuthBridge) {
  authBridge = bridge;
}

// Add Financial Year and Location headers only if required by the backend.
let contextHeaders: () => Record<string, string> = () => ({});

export function configureContextHeaders(getHeaders: () => Record<string, string>) {
  contextHeaders = getHeaders;
}

// Adapter: Handles mock data or real API responses.
const realAdapter: AxiosAdapter = axios.getAdapter(axios.defaults.adapter);

// If a path is listed in VITE_MOCK_REAL_PATHS, requests go to the real server
// even in mock mode (endpoint-by-endpoint switching).
export function goesToRealServer(url: string | undefined, realPaths: readonly string[] = env.mockRealPaths): boolean {
  const path = (url ?? "").replace(/^https?:\/\/[^/]+/, "");
  return realPaths.some((prefix) => path === prefix || path.startsWith(prefix.endsWith("/") ? prefix : `${prefix}/`));
}

// Mock code is loaded only when VITE_USE_MOCK=true, so it is not included in the production build.

const mockOrRealAdapter: AxiosAdapter = async (config) => {
  if (goesToRealServer(config.url)) return realAdapter(config);
  const { mockAdapter } = await import("./mockAdapter");
  return mockAdapter(config, realAdapter);
};

// The server URL and mock/real settings are read from env at request time,
// not at creation time, so values from config.json are applied.
export const apiClient = axios.create({
  timeout: 30_000,
  withCredentials: true, // refresh token httpOnly cookie madhe asto (doc section 12)
  adapter: (config) => (env.useMock ? mockOrRealAdapter : realAdapter)(config),
});

// Module-specific server: Uses VITE_API_BASE_URL_<MODULE> from .env if available; otherwise, uses the common server.
export function moduleBaseUrl(
  module: ApiModule | undefined,
  urls: Readonly<Record<ApiModule, string>> = env.moduleBaseUrls,
): string | undefined {
  return module ? urls[module] || undefined : undefined;
}

function createRequestId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

function isNoRefreshUrl(url: string | undefined): boolean {
  return !!url && AUTH_NO_REFRESH_URLS.some((path) => url.endsWith(path));
}

// ---- Request interceptor: token, request id, context headers ----
apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  // Module-specific server, otherwise the common server (config.json / .env)
  config.baseURL = moduleBaseUrl(config.module) ?? (env.apiBaseUrl || undefined);

  const headers = AxiosHeaders.from(config.headers);
  if (!headers.has("X-Request-Id")) headers.set("X-Request-Id", createRequestId());

  const token = authBridge?.getAccessToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);

  for (const [name, value] of Object.entries(contextHeaders())) {
    if (value) headers.set(name, value);
  }

  config.headers = headers;
  return config;
});

// ---- Error shape ----
function readRequestId(error: AxiosError): string | null {
  const fromResponse = error.response?.headers?.["x-request-id"];
  if (typeof fromResponse === "string") return fromResponse;
  const fromRequest = error.config?.headers?.["X-Request-Id"];
  return typeof fromRequest === "string" ? fromRequest : null;
}

// The backend error format is not confirmed yet, so commonly used formats are supported:
// { errors: { field: "msg" } }, { errors: { field: ["msg"] } }, { errors: [{ field, message }] }

function readFieldErrors(data: unknown): ApiFieldErrors {
  if (!data || typeof data !== "object") return {};
  const errors = (data as { errors?: unknown }).errors;
  const result: ApiFieldErrors = {};

  if (Array.isArray(errors)) {
    for (const item of errors) {
      if (item && typeof item === "object") {
        const { field, message } = item as { field?: unknown; message?: unknown };
        if (typeof field === "string" && typeof message === "string") result[field] = message;
      }
    }
  } else if (errors && typeof errors === "object") {
    for (const [field, value] of Object.entries(errors as Record<string, unknown>)) {
      if (typeof value === "string") result[field] = value;
      else if (Array.isArray(value) && typeof value[0] === "string") result[field] = value[0];
    }
  }
  return result;
}

function readServerMessage(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const { message, title } = data as { message?: unknown; title?: unknown };
  if (typeof message === "string" && message.trim()) return message;
  if (typeof title === "string" && title.trim()) return title;
  return null;
}

export function toApiError(error: unknown): ApiError {
  const module = (error as { config?: { module?: ApiModule } } | null)?.config?.module ?? null;
  if (axios.isCancel(error)) {
    return { status: null, message: "", fieldErrors: {}, requestId: null, cancelled: true, module };
  }
  if (!axios.isAxiosError(error)) {
    const message = error instanceof Error ? error.message : MESSAGES.unknownError;
    return { status: null, message, fieldErrors: {}, requestId: null, cancelled: false, module };
  }

  const status = error.response?.status ?? null;
  const data = error.response?.data;
  let message: string;

  if (status === null) {
    message = error.code === "ECONNABORTED" ? MESSAGES.timeout : MESSAGES.networkError;
  } else if (status === 403) {
    message = readServerMessage(data) ?? MESSAGES.forbidden;
  } else if (status === 404) {
    message = readServerMessage(data) ?? MESSAGES.notFound;
  } else if (status === 400 || status === 422) {
    message = readServerMessage(data) ?? MESSAGES.validation;
  } else if (status === 401) {
    message = readServerMessage(data) ?? MESSAGES.sessionExpired;
  } else if (status >= 500) {
    message = MESSAGES.serverError;
  } else {
    message = readServerMessage(data) ?? MESSAGES.unknownError;
  }

  return {
    status,
    message,
    fieldErrors: readFieldErrors(data),
    requestId: readRequestId(error),
    cancelled: false,
    module,
  };
}

// 401: Handle only one token refresh. Other requests wait for it to complete.
let refreshPromise: Promise<string> | null = null;

function refreshOnce(): Promise<string> {
  if (!authBridge) return Promise.reject(new Error("Auth is not configured"));
  if (!refreshPromise) {
    refreshPromise = authBridge.refreshAccessToken().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
}

function showGlobalMessage(apiError: ApiError) {
  const suffix = apiError.requestId ? ` (${MESSAGES.requestIdLabel}: ${apiError.requestId})` : "";
  if (apiError.status === 403) toast.error(apiError.message);
  else if (apiError.status === null || apiError.status >= 500) toast.error(apiError.message + suffix);
  // 400, 422, and 404: The page displays these errors below the field or within the page.
}

// ---- Response interceptor ----
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    // 204 or empty response means no data, not an error.
    if (response.status === 204 || response.data === "" || response.data === undefined) {
      response.data = null;
    }
    return response;
  },
  async (error: unknown) => {
    if (axios.isCancel(error)) return Promise.reject(error);

    if (axios.isAxiosError(error) && error.response?.status === 401 && error.config) {
      const config = error.config;
      const canRefresh = authBridge && !config._retried && !isNoRefreshUrl(config.url);

      if (canRefresh) {
        try {
          const newToken = await refreshOnce();
          config._retried = true;
          const headers = AxiosHeaders.from(config.headers);
          headers.set("Authorization", `Bearer ${newToken}`);
          config.headers = headers;
          return apiClient.request(config);
        } catch {
          authBridge?.onSessionExpired();
          return Promise.reject(error);
        }
      }

      if (config._retried && !isNoRefreshUrl(config.url)) {
        authBridge?.onSessionExpired();
      }
      return Promise.reject(error);
    }

    const apiError = toApiError(error);
    const silent = axios.isAxiosError(error) && error.config?.silent === true;
    if (!silent) showGlobalMessage(apiError);
    return Promise.reject(error);
  },
);
