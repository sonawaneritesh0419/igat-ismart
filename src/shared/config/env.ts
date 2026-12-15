import { z } from "zod";

// Reads and validates all .env values in one place.
// Other files use this env object instead of accessing import.meta.env directly.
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
    // Phase 12: mock mode madhe suddha he path khare server kade jatat (comma ne vegle).
    // Udaharan: "/auth,/menu,/lookups" -> endpoint by endpoint real API var (doc section 11).
    VITE_MOCK_REAL_PATHS: z.string().trim().default(""),
    // Phase 14: module-wise backend. Rikama = VITE_API_BASE_URL ch vaparto.
    // Backend vegle services (Airlines, Cargo...) dila tar fakt ithe URL dya.
    VITE_API_BASE_URL_AIRLINES: z.string().trim().default(""),
    VITE_API_BASE_URL_CARGO: z.string().trim().default(""),
    VITE_API_BASE_URL_CAB_SERVICE: z.string().trim().default(""),
    VITE_API_BASE_URL_MASTERS: z.string().trim().default(""),
  })
  .refine((v) => v.VITE_USE_MOCK === "true" || v.VITE_API_BASE_URL !== "", {
    message: "VITE_API_BASE_URL is required when VITE_USE_MOCK is false",
    path: ["VITE_API_BASE_URL"],
  });

// Rikami value ("") mhanje "value dili nahi" ase manto, mhanje default lagel.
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

export const env = {
  apiBaseUrl: parsed.data.VITE_API_BASE_URL,
  useMock: parsed.data.VITE_USE_MOCK === "true",
  sessionIdleTimeoutMin: parsed.data.VITE_SESSION_IDLE_TIMEOUT_MIN,
  mockRealPaths: parsed.data.VITE_MOCK_REAL_PATHS.split(",")
    .map((path) => path.trim())
    .filter(Boolean),
  // Module cha swatacha server (rikama = apiBaseUrl). apiClient he vaparto.
  moduleBaseUrls: {
    airlines: parsed.data.VITE_API_BASE_URL_AIRLINES,
    cargo: parsed.data.VITE_API_BASE_URL_CARGO,
    "cab-service": parsed.data.VITE_API_BASE_URL_CAB_SERVICE,
    masters: parsed.data.VITE_API_BASE_URL_MASTERS,
  },
  mode: import.meta.env.MODE,
  isDev: import.meta.env.DEV,
} as const;
