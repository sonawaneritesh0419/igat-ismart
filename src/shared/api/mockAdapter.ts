import {
  AxiosError,
  AxiosHeaders,
  CanceledError,
  type AxiosAdapter,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from "axios";
import { ENDPOINTS } from "./apiEndpoints";
import { accountRoutes, checkPassword, findLoginUser, isTokenRevoked } from "./mockAccounts";
import {
  mockAgents,
  mockAirlines,
  mockCostCentres,
  mockDebtors,
  mockReceivedSeries,
  mockSaleInvoices,
  mockBanks,
  mockEmployees,
  mockAccounts,
  MOCK_SCREENS,
  type MockScreen,
  mockFinancialYears,
  mockLocations,
  mockMenu,
  mockStockTypes,
  mockUsers,
} from "./mockData";

// =====================================================================
// mockAdapter: When VITE_USE_MOCK=true, Axios gets responses from this adapter
// (doc section 11). Interceptors (token, errors, 204) also work in mock mode.
// If no mock exists for an endpoint, the request automatically goes to the real server.
// =====================================================================
const MOCK_DELAY_MS = 400;

// ---- Phase 11: Test different states (mock mode only) ----
// In the browser console:
//   localStorage.setItem("ismart-mock-fail", "dashboard|daily-collection")  -> Returns a 500 error for this URL.
//   localStorage.setItem("ismart-mock-empty", "lookups/banks|data-listing") -> Returns empty data ("no data").
//   localStorage.setItem("ismart-mock-delay", "3000")                       -> Shows loading for 3 seconds.
// To disable: localStorage.removeItem("ismart-mock-fail") (same for the others).
function mockSetting(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function matchesSetting(key: string, path: string): boolean {
  const pattern = mockSetting(key);
  if (!pattern) return false;
  try {
    return new RegExp(pattern).test(path);
  } catch {
    return path.includes(pattern);
  }
}

//  Empty data: list -> [], paged -> { items: [], total: 0 }, chart -> points: []
function emptyLike(data: unknown): unknown {
  if (Array.isArray(data)) return [];
  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>;
    if ("items" in record) return { ...record, items: [], total: 0 };
    if ("points" in record) return { ...record, points: [] };
    if ("rows" in record || "values" in record) return { rows: [] };
  }
  return null;
}

// Simulates a "refresh cookie" in mock mode (real cookies are shared across all tabs,
// so localStorage is used). Only for mock mode; no real token is used.
// storage unavailable (for example, in tests) – mock session is not stored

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
  // Multipart (with file): Values from FormData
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
  // Tokens issued before a password change are invalid (all sessions are revoked).
  if (isTokenRevoked(userId, token)) return null;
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
    // storage unavailable (for example, in tests) – mock session is not stored
  }
}

const unauthorized: MockReply = { status: 401, data: { message: "Session expired." } };

// ---- Sample data for all screens (based on the generated list) ----
const PASSENGERS = ["Asha Rao", "Vikram Mehta", "Priya Nair", "John Mathew", "Fatima Khan"];
const SECTORS = ["BOM-DEL", "DEL-BLR", "BOM-DXB", "BLR-SIN", "DEL-LHR"];

function sampleCell(name: string, type: string, index: number): string {
  const n = name.toLowerCase();
 // Different values for each column (so all columns do not look the same)
  const seed = [...name].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  if (type === "amount") return ((((index + 1) * 7919 + seed * 613) % 900000) / 100 + 250).toFixed(2);
  if (type === "date") return `2026-11-${String((index % 28) + 1).padStart(2, "0")}`;
  if (type === "number") return String(((index * 37) % 90) + 5);
  if (n.includes("agent") || n === "party" || n === "debtor") return mockAgents[index % mockAgents.length].name;
  if (n.includes("airline") || n.startsWith("classcarrier")) return mockAirlines[index % mockAirlines.length].code;
  if (n.includes("location")) return mockLocations[index % mockLocations.length].name;
  if (n.includes("passenger")) return PASSENGERS[index % PASSENGERS.length];
  if (n === "sector") return SECTORS[index % SECTORS.length];
  if (n === "from") return SECTORS[index % SECTORS.length].slice(0, 3);
  if (n === "to") return SECTORS[index % SECTORS.length].slice(4);
  if (n.includes("ticket")) return `098${String(2400000000 + index * 7919).slice(0, 10)}`;
  if (n === "awb") return `098-${String(10000000 + index * 731).slice(0, 8)}`;
  if (n.includes("creditnote")) return `CN/2026-27/${String(100 + index).padStart(6, "0")}`;
  if (n.includes("accountcode")) return mockAccounts[index % mockAccounts.length].code;
  if (n === "class") return ["Y", "J", "F"][index % 3];
  if (n === "documenttype") return ["Invoice", "Receipt", "Credit note"][index % 3];
  if (n.includes("description")) return `Description ${index + 1}`;
  if (n.includes("tourcode")) return `TC${2026 + (index % 5)}`;
  if (n.includes("farebasis")) return ["YLOW", "JFLEX", "YSAVER"][index % 3];
  if (n.includes("flight")) return `AI ${300 + index}`;
  if (n.includes("coupon")) return String((index % 4) + 1);
  return `${name.slice(0, 3).toUpperCase()}-${1001 + index}`;
}

const screenRows = new Map<string, Record<string, string>[]>();
function rowsFor(screen: MockScreen, count = 57): Record<string, string>[] {
  const cached = screenRows.get(screen.endpoint);
  if (cached) return cached;
  const rows = Array.from({ length: count }, (_, index) => {
    const row: Record<string, string> = { id: `${screen.endpoint}-${index + 1}` };
    for (const [name, type] of screen.columns ?? []) row[name] = sampleCell(name, type, index);
    return row;
  });
  screenRows.set(screen.endpoint, rows);
  return rows;
}

const savedCount = new Map<string, number>();
function nextNumber(screen: MockScreen) {
  const next = (savedCount.get(screen.endpoint) ?? 0) + 1;
  savedCount.set(screen.endpoint, next);
  return `${screen.prefix}/2026-27/${String(next).padStart(6, "0")}`;
}

// Report filters (mock): Date range and text / code filters on columns. Both code (AG0001, BOM) and name are supported.
const LOOKUP_NAMES = [...mockAgents, ...mockLocations, ...mockAirlines, ...mockBanks, ...mockEmployees, ...mockAccounts];
const NOT_FILTERS = new Set(["page", "pageSize", "sortBy", "sortDir", "financialYear", "location"]);

function filterRows(rows: Record<string, string>[], query: Record<string, string>) {
  const from = query.dateFrom || query.fromDate;
  const to = query.dateTo || query.toDate;
  const textFilters = Object.entries(query).filter(([key, value]) => value && !NOT_FILTERS.has(key) && rows[0] && key in rows[0]);
  return rows.filter((row) => {
    if (row.date && from && row.date < from) return false;
    if (row.date && to && row.date > to) return false;
    return textFilters.every(([key, value]) => {
      const cell = String(row[key] ?? "").toLowerCase();
      const name = LOOKUP_NAMES.find((item) => item.code === value)?.name;
      return [value, name].some((candidate) => candidate && cell.includes(candidate.toLowerCase()));
    });
  });
}

function pagedRows(rows: Record<string, string>[], query: Record<string, string>) {
  let result = filterRows(rows, query);
  const sortBy = query.sortBy;
  if (sortBy && rows[0] && sortBy in rows[0]) {
    const dir = query.sortDir === "desc" ? -1 : 1;
    result = [...rows].sort((a, b) => {
      const left = /^-?\d+(\.\d+)?$/.test(a[sortBy]) ? Number(a[sortBy]) : a[sortBy];
      const right = /^-?\d+(\.\d+)?$/.test(b[sortBy]) ? Number(b[sortBy]) : b[sortBy];
      return left < right ? -dir : left > right ? dir : 0;
    });
  }
  const page = Math.max(1, Number(query.page) || 1);
  const pageSize = Math.max(1, Number(query.pageSize) || 20);
  return { items: result.slice((page - 1) * pageSize, page * pageSize), total: result.length };
}

function screenFile(screen: MockScreen, kind: "print" | "excel", query: Record<string, string>): MockReply {
  const rows = filterRows(rowsFor(screen), query);
  // If there are no records, return 204. The button displays "Nothing to export".
  if (rows.length === 0) return { status: 204 };
  const names = (screen.columns ?? []).map(([name]) => name);
  const csv = [names.join(","), ...rows.map((row) => names.map((name) => row[name]).join(","))].join("\n");
  return {
    status: 200,
    data: new Blob([csv], { type: kind === "excel" ? "text/csv" : "text/plain" }),
    headers: { "content-disposition": `attachment; filename="${screen.endpoint}-${kind}.${kind === "excel" ? "csv" : "txt"}"` },
  };
}

function screenRoutes(): MockRoute[] {
  const list: MockRoute[] = [];
  const endpoints = ENDPOINTS as Record<string, string>;
  for (const screen of MOCK_SCREENS) {
    const url = endpoints[screen.endpoint];
   // Save: Always returns 201 with a new number (server-side validation will be added later)
    list.push({
      method: "POST",
      path: url,
      handler: ({ token, body }) => {
        if (!userFromToken(token)) return unauthorized;
        const data: Record<string, unknown> = { documentNumber: nextNumber(screen) };
        if (screen.importAwb) data.remainingAwbs = String(Math.max(0, Number(body.remainingAwbs || body.totalAwbs || 1) - 1));
        return { status: 201, data };
      },
    });
    if (screen.kind !== "entry") {
      list.push({ method: "GET", path: url, handler: ({ query }) => ({ status: 200, data: pagedRows(rowsFor(screen), query) }) });
    }
    if (endpoints[`${screen.endpoint}Print`]) {
      list.push({ method: "GET", path: endpoints[`${screen.endpoint}Print`], handler: ({ query }) => screenFile(screen, "print", query) });
    }
    if (endpoints[`${screen.endpoint}Excel`]) {
      list.push({ method: "GET", path: endpoints[`${screen.endpoint}Excel`], handler: ({ query }) => screenFile(screen, "excel", query) });
    }
    if (endpoints[`${screen.endpoint}Details`]) {
      list.push({
        method: "GET",
        path: endpoints[`${screen.endpoint}Details`],
        handler: () => ({
          status: 200,
          data: { values: screen.detailValues, rows: screen.columns ? rowsFor(screen, 6).slice(0, 6) : undefined },
        }),
      });
    }
    for (const action of ["Approve", "Reject", "CreditNotes"]) {
      const actionUrl = endpoints[`${screen.endpoint}${action}`];
      if (actionUrl) {
        list.push({
          method: "POST",
          path: actionUrl,
          handler: ({ token }) =>
            userFromToken(token) ? { status: 200, data: { message: action === "CreditNotes" ? "6 credit notes generated." : "Done." } } : unauthorized,
        });
      }
    }
  }
  return list;
}


// ---- Home widgets (different values based on financial year / location) ---- ----
function dashboardWidget(key: string, query: Record<string, string>): MockReply {
  const seed = [...`${query.financialYear ?? ""}|${query.location ?? ""}`].reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const amount = (base: number, step: number) => (base + ((seed * step) % 97) * 1375.5).toFixed(2);
  const kpi = (value: string, format: "amount" | "count", change: number) => ({ status: 200, data: { value, format, change } });
  switch (key) {
    case "airlines-sales-today":
      return kpi(amount(842000, 7), "amount", 12.4);
    case "cargo-sales-today":
      return kpi(amount(315000, 11), "amount", -3.2);
    case "collections-today":
      return kpi(amount(598000, 5), "amount", 6.8);
    case "pending-approvals":
      return kpi(String(4 + (seed % 9)), "count", -12);
    case "sales-trend": {
      const days = ["01 Dec", "02 Dec", "03 Dec", "04 Dec", "05 Dec", "06 Dec", "07 Dec"];
      return {
        status: 200,
        data: {
          series: [
            { key: "airlines", label: "Airlines" },
            { key: "cargo", label: "Cargo" },
          ],
          points: days.map((label, index) => ({
            label,
            airlines: Math.round(620000 + ((seed + index * 37) % 23) * 21000),
            cargo: Math.round(210000 + ((seed + index * 53) % 19) * 12500),
          })),
        },
      };
    }
    case "collections-by-mode": {
     // Bengaluru: Empty state for testing the "no data" scenario.
      if (query.location === "Bengaluru") return { status: 200, data: { series: [{ key: "amount", label: "Amount" }], points: [] } };
      const modes = ["Cash", "Cheque", "Card", "NEFT / RTGS", "UPI"];
      return {
        status: 200,
        data: {
          series: [{ key: "amount", label: "Amount" }],
          points: modes.map((label, index) => ({ label, amount: Math.round(180000 + ((seed + index * 29) % 31) * 52000) })),
        },
      };
    }
    default:
      return { status: 404, data: { message: "Widget not found." } };
  }
}

// ---- Mock routes ----
const routes: MockRoute[] = [
  // ===== Auth =====
  {
    method: "POST",
    path: ENDPOINTS.authLogin,
    handler: ({ body }) => {
      // User name, email, or mobile number + password.
      const identifier = String(body.userName ?? "");
      const user = findLoginUser(identifier);
      if (!user || !checkPassword(user.id, body.password)) {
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
  // OTP, Forgot / Reset password, Change password, My profile (mockAccounts.ts)
  ...accountRoutes({
    currentUser: userFromToken,
    clearSession: (userId) => {
      if (readSession() === userId) writeSession(null);
    },
    unauthorized,
  }),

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
  {
    method: "GET",
    path: ENDPOINTS.dashboardWidget,
    handler: ({ token, params, query }) => (userFromToken(token) ? dashboardWidget(params.key, query) : unauthorized),
  },
  { method: "GET", path: ENDPOINTS.banks, handler: () => ({ status: 200, data: mockBanks }) },
  { method: "GET", path: ENDPOINTS.employees, handler: () => ({ status: 200, data: mockEmployees }) },
  {
    method: "GET",
    path: ENDPOINTS.accounts,
    handler: ({ query }) => {
      const text = (query.search ?? "").toLowerCase();
      const items = mockAccounts.filter((item) => !text || item.name.toLowerCase().includes(text) || item.code.includes(text));
      return { status: 200, data: items };
    },
  },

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
        rows = [...rows].reverse(); // Sort by newest first.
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

  // ===== Testing: Test any error code, for example GET /__mock__/error/500 ===== =====
  {
    method: "GET",
    path: "/__mock__/error/:status",
    handler: ({ params }) => ({
      status: Number(params.status) || 500,
      data: { message: `Mock error ${params.status}` },
    }),
  },
];

//  Add routes screens (from MOCK_SCREENS)
routes.push(...screenRoutes());

// Matches paths such as "/__mock__/error/:status"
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

// GET query params (Axios config.params + ?a=b from the URL)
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

  // Mock not found: Send the request to the real server
  if (!found) return realAdapter(config);

  const signal = config.signal as AbortSignal | undefined;
  // No delay for login / session requests (only screen loading needs to be tested)
  const delaySetting = path.startsWith("/auth/") ? 0 : Number(mockSetting("ismart-mock-delay"));
  try {
    await wait(Number.isFinite(delaySetting) && delaySetting > 0 ? delaySetting : MOCK_DELAY_MS, signal);
  } catch {
    throw new CanceledError(undefined, undefined, config);
  }

  let reply = found.route.handler({
    body: readBody(config.data),
    params: found.params,
    query: readQuery(config),
    token: readToken(config),
  });
  //  Auth requests never fail or return empty data (otherwise login will not work)
  if (!path.startsWith("/auth/") && method === "GET") {
    if (matchesSetting("ismart-mock-fail", path)) {
      reply = { status: 500, data: { message: "Mock server error (ismart-mock-fail)." } };
    } else if (matchesSetting("ismart-mock-empty", path) && reply.status === 200) {
      reply = { status: 200, data: emptyLike(reply.data) };
    }
  }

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
