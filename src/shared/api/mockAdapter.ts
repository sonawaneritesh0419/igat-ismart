import {
  AxiosError,
  AxiosHeaders,
  CanceledError,
  type AxiosAdapter,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { ENDPOINTS } from "./apiEndpoints";
import {
  MOCK_PASSWORD,
  mockAirlines,
  mockFinancialYears,
  mockLocations,
  mockMenu,
  mockStockTypes,
  mockUsers,
} from "./mockData";

// =====================================================================
// mockAdapter: Used when VITE_USE_MOCK=true.
// Axios gets mock responses through this adapter.
// Interceptors also work in mock mode.
// Endpoints without mock data use the real API.
// =====================================================================

const MOCK_DELAY_MS = 400;
// Simulates a shared refresh cookie using localStorage in mock mode.
// Only for testing; no real token is used.
const MOCK_SESSION_KEY = "ismart-mock-session";

type MockReply = { status: number; data?: unknown };
type MockContext = {
  body: Record<string, unknown>;
  params: Record<string, string>;
  token: string | null;
};
type MockHandler = (ctx: MockContext) => MockReply;
type MockRoute = { method: string; path: string; handler: MockHandler };

// ---- Helpers ----
function readBody(data: unknown): Record<string, unknown> {
  if (typeof data === "string" && data.trim()) {
    try {
      return JSON.parse(data) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  return data && typeof data === "object" ? (data as Record<string, unknown>) : {};
}

function readToken(config: InternalAxiosRequestConfig): string | null {
  const value = AxiosHeaders.from(config.headers).get("Authorization");
  return typeof value === "string" && value.startsWith("Bearer ") ? value.slice(7) : null;
}

function makeToken(userId: string) {
  return `mock-access.${userId}.${Date.now()}`;
}

function userFromToken(token: string | null) {
  if (!token?.startsWith("mock-access.")) return null;
  const userId = token.split(".")[1];
  return mockUsers.find((user) => user.id === userId) ?? null;
}

function readSession(): string | null {
  try {
    return localStorage.getItem(MOCK_SESSION_KEY);
  } catch {
    return null;
  }
}

function writeSession(userId: string | null) {
  try {
    if (userId) localStorage.setItem(MOCK_SESSION_KEY, userId);
    else localStorage.removeItem(MOCK_SESSION_KEY);
  } catch {
    // Not stored in browser storage; the mock session exists only in memory.
  }
}

const unauthorized: MockReply = { status: 401, data: { message: "Session expired." } };

// ---- Mock routes ----
const routes: MockRoute[] = [
  // ===== Auth =====
  {
    method: "POST",
    path: ENDPOINTS.authLogin,
    handler: ({ body }) => {
      const userName = String(body.userName ?? "").trim().toLowerCase();
      const user = mockUsers.find((item) => item.userName === userName);
      if (!user || body.password !== MOCK_PASSWORD) {
        return { status: 401, data: { message: "Invalid user name or password." } };
      }
      writeSession(user.id);
      return { status: 200, data: { accessToken: makeToken(user.id), expiresIn: 900, user } };
    },
  },
  {
    method: "POST",
    path: ENDPOINTS.authRefresh,
    handler: () => {
      const userId = readSession();
      if (!userId) return unauthorized;
      return { status: 200, data: { accessToken: makeToken(userId), expiresIn: 900 } };
    },
  },
  {
    method: "GET",
    path: ENDPOINTS.authMe,
    handler: ({ token }) => {
      const user = userFromToken(token);
      return user ? { status: 200, data: user } : unauthorized;
    },
  },
  {
    method: "POST",
    path: ENDPOINTS.authLogout,
    handler: () => {
      writeSession(null);
      return { status: 204 };
    },
  },
  {
    method: "POST",
    path: ENDPOINTS.authChangePassword,
    handler: ({ token, body }) => {
      if (!userFromToken(token)) return unauthorized;
      if (body.currentPassword !== MOCK_PASSWORD) {
        return {
          status: 422,
          data: {
            message: "Please correct the highlighted fields.",
            errors: { currentPassword: "Current password is not correct." },
          },
        };
      }
      return { status: 204 };
    },
  },

  // ===== Menu =====
  { method: "GET", path: ENDPOINTS.menu, handler: () => ({ status: 200, data: mockMenu }) },

  // ===== Lookups =====
  {
    method: "GET",
    path: ENDPOINTS.financialYears,
    handler: () => ({ status: 200, data: mockFinancialYears }),
  },
  { method: "GET", path: ENDPOINTS.locations, handler: () => ({ status: 200, data: mockLocations }) },
  { method: "GET", path: ENDPOINTS.airlines, handler: () => ({ status: 200, data: mockAirlines }) },
  { method: "GET", path: ENDPOINTS.stockTypes, handler: () => ({ status: 200, data: mockStockTypes }) },

  // Testing: Test different error codes using this endpoint, e.g. GET /__mock__/error/500.
  {
    method: "GET",
    path: "/__mock__/error/:status",
    handler: ({ params }) => ({
      status: Number(params.status) || 500,
      data: { message: `Mock error ${params.status}` },
    }),
  },
];

// Matches paths like "/__mock__/error/:status". The params object will contain the value of the status parameter.
function matchPath(pattern: string, path: string): Record<string, string> | null {
  const patternParts = pattern.split("/").filter(Boolean);
  const pathParts = path.split("/").filter(Boolean);
  if (patternParts.length !== pathParts.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < patternParts.length; i++) {
    const expected = patternParts[i];
    const actual = decodeURIComponent(pathParts[i]);
    if (expected.startsWith(":")) params[expected.slice(1)] = actual;
    else if (expected !== actual) return null;
  }
  return params;
}

function requestPath(config: InternalAxiosRequestConfig): string {
  const url = config.url ?? "";
  const withoutBase =
    config.baseURL && url.startsWith(config.baseURL) ? url.slice(config.baseURL.length) : url;
  const path = withoutBase.replace(/^https?:\/\/[^/]+/, "").split("?")[0];
  return path.startsWith("/") ? path : `/${path}`;
}

function wait(ms: number, signal: AbortSignal | undefined) {
  return new Promise<void>((resolve, reject) => {
    if (signal?.aborted) return reject(new Error("aborted"));
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener?.("abort", () => {
      clearTimeout(timer);
      reject(new Error("aborted"));
    });
  });
}

export async function mockAdapter(
  config: InternalAxiosRequestConfig,
  realAdapter: AxiosAdapter,
): Promise<AxiosResponse> {
  const method = (config.method ?? "get").toUpperCase();
  const path = requestPath(config);

  let found: { route: MockRoute; params: Record<string, string> } | null = null;
  for (const route of routes) {
    if (route.method !== method) continue;
    const params = matchPath(route.path, path);
    if (params) {
      found = { route, params };
      break;
    }
  }

  // If mock mode is disabled, send the request to the real server.
  if (!found) return realAdapter(config);

  const signal = config.signal as AbortSignal | undefined;
  try {
    await wait(MOCK_DELAY_MS, signal);
  } catch {
    throw new CanceledError(undefined, undefined, config);
  }

  const reply = found.route.handler({
    body: readBody(config.data),
    params: found.params,
    token: readToken(config),
  });

  const response: AxiosResponse = {
    data: reply.data ?? "",
    status: reply.status,
    statusText: String(reply.status),
    headers: new AxiosHeaders({
      "content-type": "application/json",
      "x-request-id": String(AxiosHeaders.from(config.headers).get("X-Request-Id") ?? ""),
    }),
    config,
    request: { mock: true },
  };

  if (reply.status >= 200 && reply.status < 300) return response;

  throw new AxiosError(
    `Request failed with status code ${reply.status}`,
    reply.status >= 500 ? AxiosError.ERR_BAD_RESPONSE : AxiosError.ERR_BAD_REQUEST,
    config,
    response.request,
    response,
  );
}
