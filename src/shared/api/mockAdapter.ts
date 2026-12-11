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
  mockBanks,
  mockEmployees,
  mockAccounts,
  MOCK_SCREENS,
  type MockScreen,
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


// ---- Phase 9: sarva screens sathi sample data (generated list varun) ----
const PASSENGERS = ["Asha Rao", "Vikram Mehta", "Priya Nair", "John Mathew", "Fatima Khan"];
const SECTORS = ["BOM-DEL", "DEL-BLR", "BOM-DXB", "BLR-SIN", "DEL-LHR"];

function sampleCell(name: string, type: string, index: number): string {
  const n = name.toLowerCase();
  // Column pramane vegle akde (sagle columns sarkhe disu naye)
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

function pagedRows(rows: Record<string, string>[], query: Record<string, string>) {
  let result = rows;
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

function screenFile(screen: MockScreen, kind: "print" | "excel"): MockReply {
  const rows = rowsFor(screen);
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
    // Save: nehmi 201 aani navin number (validation server var nantar)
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
      list.push({ method: "GET", path: endpoints[`${screen.endpoint}Print`], handler: () => screenFile(screen, "print") });
    }
    if (endpoints[`${screen.endpoint}Excel`]) {
      list.push({ method: "GET", path: endpoints[`${screen.endpoint}Excel`], handler: () => screenFile(screen, "excel") });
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


// ---- // Home widgets (different figures based on financial year / location). ----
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

// Phase 9 screens che routes (MOCK_SCREENS varun)
routes.push(...screenRoutes());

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
