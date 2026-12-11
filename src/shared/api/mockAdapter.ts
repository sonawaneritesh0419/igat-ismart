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
  mockAgents,
  mockAirlines,
  mockCostCentres,
  mockDebtors,
  mockReceivedSeries,
  mockSaleInvoices,
  mockDemoReport,
  mockFinancialYears,
  mockLocations,
  mockMenu,
  mockStockTypes,
  mockUsers,
} from "./mockData";

// =====================================================================
// mockAdapter: VITE_USE_MOCK=true asel tevha Axios ya adapter kadun uttar gheto
// (doc section 11). Interceptors (token, errors, 204) mock mode madhe suddha chaltat.
// Jya endpoint cha mock nahi, to request aaplya-aap real server kade jato.
// =====================================================================

const MOCK_DELAY_MS = 400;
// Mock mode madhe "refresh cookie" chi nakkal (khari cookie sarva tabs madhe share hote,
// mhanun localStorage). Fakt mock sathi; khara token nahi.
const MOCK_SESSION_KEY = "ismart-mock-session";

type MockReply = { status: number; data?: unknown; headers?: Record<string, string> };
type MockContext = {
  body: Record<string, unknown>;
  params: Record<string, string>;
  query: Record<string, string>;
  token: string | null;
};
type MockHandler = (ctx: MockContext) => MockReply;
type MockRoute = { method: string; path: string; handler: MockHandler };

// ---- Helpers ----
function readBody(data: unknown): Record<string, unknown> {
  // Multipart (file sobat): FormData madhil values
  if (typeof FormData !== "undefined" && data instanceof FormData) {
    const result: Record<string, unknown> = {};
    data.forEach((value, key) => {
      result[key] = value;
    });
    return result;
  }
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
    // storage nahi (udaharan test) – mock session fakt memory madhe nahi rahat
  }
}

const unauthorized: MockReply = { status: 401, data: { message: "Session expired." } };

// ---- Demo report helpers ----
function demoReportRows(query: Record<string, string>) {
  const agent = (query.agent ?? "").toLowerCase();
  let rows = mockDemoReport.filter(
    (row) =>
      (!agent || row.agent.toLowerCase().includes(agent)) &&
      (!query.dateFrom || row.date >= query.dateFrom) &&
      (!query.dateTo || row.date <= query.dateTo) &&
      (!query.status || row.status === query.status),
  );
  const sortBy = query.sortBy as keyof (typeof mockDemoReport)[number] | undefined;
  if (sortBy && sortBy in (mockDemoReport[0] ?? {})) {
    const dir = query.sortDir === "desc" ? -1 : 1;
    rows = [...rows].sort((a, b) => {
      const left = sortBy === "amount" ? Number(a[sortBy]) : a[sortBy];
      const right = sortBy === "amount" ? Number(b[sortBy]) : b[sortBy];
      return left < right ? -dir : left > right ? dir : 0;
    });
  }
  return rows;
}

function demoReportPage(query: Record<string, string>) {
  const rows = demoReportRows(query);
  const page = Math.max(1, Number(query.page) || 1);
  const pageSize = Math.max(1, Number(query.pageSize) || 20);
  return { items: rows.slice((page - 1) * pageSize, page * pageSize), total: rows.length };
}

// Mock file: khari file server banavel. Ithe chhoti CSV / text file.
function demoReportFile(query: Record<string, string>, kind: "print" | "pdf" | "excel"): MockReply {
  const rows = demoReportRows(query);
  if (rows.length === 0) return { status: 204 };
  const csv = ["Document,Date,Agent,Amount,Status", ...rows.map((r) => [r.documentNumber, r.date, r.agent, r.amount, r.status].join(","))].join("\n");
  const names = { print: "demo-report-print.txt", pdf: "demo-report.txt", excel: "demo-report.csv" };
  return {
    status: 200,
    data: new Blob([csv], { type: kind === "excel" ? "text/csv" : "text/plain" }),
    headers: { "content-disposition": `attachment; filename="${names[kind]}"` },
  };
}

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
  {
    method: "GET",
    path: ENDPOINTS.agents,
    // Server search: ?search=sky
    handler: ({ query }) => {
      const text = (query.search ?? "").toLowerCase();
      const items = mockAgents.filter(
        (agent) => !text || agent.name.toLowerCase().includes(text) || agent.code.toLowerCase().includes(text),
      );
      return { status: 200, data: items.slice(0, 20) };
    },
  },

  {
    method: "GET",
    path: ENDPOINTS.debtors,
    // ?classification=AGENT&search=sky
    handler: ({ query }) => {
      const text = (query.search ?? "").toLowerCase();
      const items = mockDebtors.filter(
        (debtor) =>
          (!query.classification || debtor.classification === query.classification) &&
          (!text || debtor.name.toLowerCase().includes(text) || debtor.code.toLowerCase().includes(text)),
      );
      return { status: 200, data: items.slice(0, 20).map(({ code, name }) => ({ code, name })) };
    },
  },
  { method: "GET", path: ENDPOINTS.costCentres, handler: () => ({ status: 200, data: mockCostCentres }) },

  // ===== Airlines: Ticket inventory receipt (multipart) =====
  {
    method: "POST",
    path: ENDPOINTS.ticketInventoryReceipts,
    handler: ({ token, body }) => {
      if (!userFromToken(token)) return unauthorized;
      const from = Number(body.seriesFrom);
      const to = Number(body.seriesTo);
      const clash = mockReceivedSeries.find(
        (range) =>
          range.airlineCode === body.airlineCode && range.prefix === body.prefix && from <= range.to && to >= range.from,
      );
      if (clash) {
        return {
          status: 422,
          data: {
            message: "Please correct the highlighted fields.",
            errors: { seriesFrom: `Series ${clash.from}–${clash.to} is already received for this airline and prefix` },
          },
        };
      }
      mockReceivedSeries.push({ airlineCode: String(body.airlineCode), prefix: String(body.prefix), from, to });
      return {
        status: 201,
        data: { receiptNumber: `TIR-${String(mockReceivedSeries.length).padStart(5, "0")}`, total: to - from + 1 },
      };
    },
  },

  // ===== Airlines: Sale invoice =====
  {
    method: "GET",
    path: ENDPOINTS.saleInvoices,
    handler: ({ query }) => {
      let rows = mockSaleInvoices.filter(
        (row) =>
          (!query.dateFrom || row.invoiceDate >= query.dateFrom) &&
          (!query.dateTo || row.invoiceDate <= query.dateTo) &&
          (!query.status || row.status === query.status) &&
          (!query.debtorCode || row.debtorCode === query.debtorCode),
      );
      const sortBy = query.sortBy as keyof (typeof mockSaleInvoices)[number] | undefined;
      if (sortBy && mockSaleInvoices[0] && sortBy in mockSaleInvoices[0]) {
        const dir = query.sortDir === "desc" ? -1 : 1;
        rows = [...rows].sort((a, b) => {
          const left = sortBy === "netValue" ? Number(a[sortBy]) : a[sortBy];
          const right = sortBy === "netValue" ? Number(b[sortBy]) : b[sortBy];
          return left < right ? -dir : left > right ? dir : 0;
        });
      } else {
        rows = [...rows].reverse(); // navin aadhi
      }
      const page = Math.max(1, Number(query.page) || 1);
      const pageSize = Math.max(1, Number(query.pageSize) || 10);
      return { status: 200, data: { items: rows.slice((page - 1) * pageSize, page * pageSize), total: rows.length } };
    },
  },
  {
    method: "POST",
    path: ENDPOINTS.saleInvoices,
    handler: ({ token, body }) => {
      if (!userFromToken(token)) return unauthorized;
      const debtor = mockDebtors.find((item) => item.code === body.debtorCode);
      if (!debtor) {
        return { status: 422, data: { message: "Please correct the highlighted fields.", errors: { debtorCode: "Debtor not found" } } };
      }
      const toPaise = (value: unknown) => Math.round(Number(value ?? 0) * 100);
      const total = ["fareCommissionable", "nonCommissionableFare", "taxes", "airlineGst"].reduce((sum, key) => sum + toPaise(body[key]), 0);
      const net = total + toPaise(body.handling);
      const saved = {
        invoiceNumber: `SI/2026-27/${String(mockSaleInvoices.length + 1).padStart(6, "0")}`,
        invoiceDate: String(body.invoiceDate),
        debtorCode: debtor.code,
        debtorName: debtor.name,
        netValue: (net / 100).toFixed(2),
        status: "Pending",
      };
      mockSaleInvoices.push(saved);
      return { status: 201, data: { ...saved, total: (total / 100).toFixed(2) } };
    },
  },

  // ===== Phase 7 demo report: paging, sort aani filter server var =====
  { method: "GET", path: ENDPOINTS.demoReport, handler: ({ query }) => ({ status: 200, data: demoReportPage(query) }) },
  { method: "GET", path: ENDPOINTS.demoReportPrint, handler: ({ query }) => demoReportFile(query, "print") },
  { method: "GET", path: ENDPOINTS.demoReportPdf, handler: ({ query }) => demoReportFile(query, "pdf") },
  { method: "GET", path: ENDPOINTS.demoReportExcel, handler: ({ query }) => demoReportFile(query, "excel") },

  // ===== Testing: kontahi error code tapasnyasathi, udaharan GET /__mock__/error/500 =====
  {
    method: "GET",
    path: "/__mock__/error/:status",
    handler: ({ params }) => ({
      status: Number(params.status) || 500,
      data: { message: `Mock error ${params.status}` },
    }),
  },
];

// "/__mock__/error/:status" sarkhe path match karto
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

// GET query params (axios config.params + URL madhil ?a=b)
function readQuery(config: InternalAxiosRequestConfig): Record<string, string> {
  const result: Record<string, string> = {};
  const url = config.url ?? "";
  const queryText = url.includes("?") ? url.slice(url.indexOf("?") + 1) : "";
  new URLSearchParams(queryText).forEach((value, key) => {
    result[key] = value;
  });
  for (const [key, value] of Object.entries((config.params ?? {}) as Record<string, unknown>)) {
    if (value !== undefined && value !== null) result[key] = Array.isArray(value) ? value.join(",") : String(value);
  }
  return result;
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

  // Mock nahi: real server kade (doc section 11, point 4)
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
    query: readQuery(config),
    token: readToken(config),
  });

  const response: AxiosResponse = {
    data: reply.data ?? "",
    status: reply.status,
    statusText: String(reply.status),
    headers: new AxiosHeaders({
      "content-type": reply.data instanceof Blob ? reply.data.type : "application/json",
      "x-request-id": String(AxiosHeaders.from(config.headers).get("X-Request-Id") ?? ""),
      ...reply.headers,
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
