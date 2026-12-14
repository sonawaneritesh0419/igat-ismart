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
    // Even in mock mode, these paths send requests to the real server (comma-separated).
    // Example: "/auth,/menu,/lookups" -> Uses the real API endpoint by endpoint.
    VITE_MOCK_REAL_PATHS: z.string().trim().default(""),
  })
  .refine((v) => v.VITE_USE_MOCK === "true" || v.VITE_API_BASE_URL !== "", {
    message: "VITE_API_BASE_URL is required when VITE_USE_MOCK is false",
    path: ["VITE_API_BASE_URL"],
  });

// Empty values ("") are treated as missing, so the default value is used.
function emptyToUndefined(value: string | undefined) {
  return value === undefined || value.trim() === "" ? undefined : value;
}

const parsed = envSchema.safeParse({
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  VITE_USE_MOCK: emptyToUndefined(import.meta.env.VITE_USE_MOCK),
  VITE_SESSION_IDLE_TIMEOUT_MIN: emptyToUndefined(import.meta.env.VITE_SESSION_IDLE_TIMEOUT_MIN),
  VITE_MOCK_REAL_PATHS: emptyToUndefined(import.meta.env.VITE_MOCK_REAL_PATHS),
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
  mode: import.meta.env.MODE,
  isDev: import.meta.env.DEV,
} as const;
