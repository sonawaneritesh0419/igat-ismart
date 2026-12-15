import { z } from "zod";

// Reads and validates .env values in one place.
// Other code does not use import.meta.env directly; it only uses this "env" object.
// (runtime configuration): .env values are fixed at build time.
// So these are only DEFAULT values. When the app starts, public/config.json (dist/config.json on the server)
// is loaded and its values override these defaults
// (runtimeConfig.ts -> applyRuntimeConfig). When config.json changes, only a page
// reload is required; no new build or redeployment is needed.

const envSchema = z
  .object({
    VITE_API_BASE_URL: z.string().trim().default(""),
    VITE_USE_MOCK: z
      .enum(["true", "false"], { error: 'VITE_USE_MOCK must be "true" or "false"' })
      .default("true"),
    VITE_SESSION_IDLE_TIMEOUT_MIN: z.coerce
      .number({ error: "VITE_SESSION_IDLE_TIMEOUT_MIN must be a number" })
      .int()
      .positive()
      .default(15),
    // Even in mock mode, these paths go to the real server (comma-separated).
    // Example: "/auth,/menu,/lookups" -> Uses the real API endpoint by endpoint.
    VITE_MOCK_REAL_PATHS: z.string().trim().default(""),
    // Module-wise backend. Empty means VITE_API_BASE_URL is used.
    // If the backend provides separate services (Airlines, Cargo...), add their URLs here.
    VITE_API_BASE_URL_AIRLINES: z.string().trim().default(""),
    VITE_API_BASE_URL_CARGO: z.string().trim().default(""),
    VITE_API_BASE_URL_CAB_SERVICE: z.string().trim().default(""),
    VITE_API_BASE_URL_MASTERS: z.string().trim().default(""),
  })
  .refine((v) => v.VITE_USE_MOCK === "true" || v.VITE_API_BASE_URL !== "", {
    message: "VITE_API_BASE_URL is required when VITE_USE_MOCK is false",
    path: ["VITE_API_BASE_URL"],
  });

// An empty value ("") means "no value provided", so the default is used.
function emptyToUndefined(value: string | undefined) {
  return value === undefined || value.trim() === "" ? undefined : value;
}

const parsed = envSchema.safeParse({
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  VITE_USE_MOCK: emptyToUndefined(import.meta.env.VITE_USE_MOCK),
  VITE_SESSION_IDLE_TIMEOUT_MIN: emptyToUndefined(import.meta.env.VITE_SESSION_IDLE_TIMEOUT_MIN),
  VITE_MOCK_REAL_PATHS: emptyToUndefined(import.meta.env.VITE_MOCK_REAL_PATHS),
  VITE_API_BASE_URL_AIRLINES: emptyToUndefined(import.meta.env.VITE_API_BASE_URL_AIRLINES),
  VITE_API_BASE_URL_CARGO: emptyToUndefined(import.meta.env.VITE_API_BASE_URL_CARGO),
  VITE_API_BASE_URL_CAB_SERVICE: emptyToUndefined(import.meta.env.VITE_API_BASE_URL_CAB_SERVICE),
  VITE_API_BASE_URL_MASTERS: emptyToUndefined(import.meta.env.VITE_API_BASE_URL_MASTERS),
});

if (!parsed.success) {
  const details = parsed.error.issues.map((issue) => `- ${issue.message}`).join("\n");
  throw new Error(`Invalid .env settings:\n${details}`);
}

//  Settings that can be changed through config.json at runtime.
export type RuntimeSettings = {
  apiBaseUrl: string;
  useMock: boolean;
  sessionIdleTimeoutMin: number;
  mockRealPaths: string[];
  moduleBaseUrls: { airlines: string; cargo: string; "cab-service": string; masters: string };
};

export type Env = RuntimeSettings & {
  // Build mode (development / production): This is fixed at build time.
  readonly mode: string;
  readonly isDev: boolean;
};

// The object itself remains the same (all imports use this object); only its values
// change when config.json is loaded (applyRuntimeConfig).
export const env: Env = {
  apiBaseUrl: parsed.data.VITE_API_BASE_URL,
  useMock: parsed.data.VITE_USE_MOCK === "true",
  sessionIdleTimeoutMin: parsed.data.VITE_SESSION_IDLE_TIMEOUT_MIN,
  mockRealPaths: parsed.data.VITE_MOCK_REAL_PATHS.split(",")
    .map((path) => path.trim())
    .filter(Boolean),
  //  Module-specific server (empty = apiBaseUrl). Used by apiClient.
  moduleBaseUrls: {
    airlines: parsed.data.VITE_API_BASE_URL_AIRLINES,
    cargo: parsed.data.VITE_API_BASE_URL_CARGO,
    "cab-service": parsed.data.VITE_API_BASE_URL_CAB_SERVICE,
    masters: parsed.data.VITE_API_BASE_URL_MASTERS,
  },
  mode: import.meta.env.MODE,
  isDev: import.meta.env.DEV,
};
