import { z } from "zod";
import { env, type RuntimeSettings } from "./env";

// =====================================================================
// Runtime configuration (change settings without redeployment).
//
// After the build, update only the dist/config.json file on the server (API URL, mock,
// idle timeout, module servers). The app reads this file again every time it starts (page load / reload).
// So, changing settings does not require a new build or full
// application redeployment: just replace config.json and reload the page.
//
// Rules:
// - If a value in config.json is null or missing, the .env (build) value remains unchanged.
// - If config.json is missing (404), .env values are used (also works in development).
// - If config.json is invalid (JSON or value), the app does not start and displays an error.
// - Browser cache: The file is loaded with "no-store", so an old copy is never used.
// =====================================================================



export const RUNTIME_CONFIG_URL = `${import.meta.env.BASE_URL}config.json`;

const optionalText = z.string().trim().nullish();

const runtimeConfigSchema = z
  .object({
    apiBaseUrl: optionalText,
    useMock: z.boolean({ error: '"useMock" must be true, false or null' }).nullish(),
    sessionIdleTimeoutMin: z
      .number({ error: '"sessionIdleTimeoutMin" must be a number or null' })
      .int('"sessionIdleTimeoutMin" must be a whole number')
      .positive('"sessionIdleTimeoutMin" must be more than 0')
      .nullish(),
    mockRealPaths: z.array(z.string().trim(), { error: '"mockRealPaths" must be a list of paths or null' }).nullish(),
    moduleBaseUrls: z
      .object({
        airlines: optionalText,
        cargo: optionalText,
        "cab-service": optionalText,
        masters: optionalText,
      })
      .partial()
      .nullish(),
  })
  // If an unknown key is added (for example, due to a spelling mistake), detect it immediately.
  .strict();

export type RuntimeConfig = z.infer<typeof runtimeConfigSchema>;

export class RuntimeConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RuntimeConfigError";
  }
}

// Applies config.json values to env (null or missing values retain their .env values).
export function applyRuntimeConfig(raw: unknown, target: RuntimeSettings = env): void {
  const parsed = runtimeConfigSchema.safeParse(raw);
  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `- ${issue.path.length ? `${issue.path.join(".")}: ` : ""}${issue.message}`)
      .join("\n");
    throw new RuntimeConfigError(`Invalid config.json:\n${details}`);
  }
  const config = parsed.data;
  const next: RuntimeSettings = {
    apiBaseUrl: config.apiBaseUrl ?? target.apiBaseUrl,
    useMock: config.useMock ?? target.useMock,
    sessionIdleTimeoutMin: config.sessionIdleTimeoutMin ?? target.sessionIdleTimeoutMin,
    mockRealPaths: config.mockRealPaths ? config.mockRealPaths.filter(Boolean) : target.mockRealPaths,
    moduleBaseUrls: {
      airlines: config.moduleBaseUrls?.airlines ?? target.moduleBaseUrls.airlines,
      cargo: config.moduleBaseUrls?.cargo ?? target.moduleBaseUrls.cargo,
      "cab-service": config.moduleBaseUrls?.["cab-service"] ?? target.moduleBaseUrls["cab-service"],
      masters: config.moduleBaseUrls?.masters ?? target.moduleBaseUrls.masters,
    },
  };
  // Same rule as .env: if mock mode is disabled, an API server URL is required.
  if (!next.useMock && !next.apiBaseUrl) {
    throw new RuntimeConfigError('Invalid config.json:\n- apiBaseUrl: required when "useMock" is false');
  }
  Object.assign(target, next);
}

// Load once before the app starts (main.tsx). Always fetch the latest copy (no-store).
export async function loadRuntimeConfig(fetcher: typeof fetch = fetch): Promise<"loaded" | "not-found"> {
  let response: Response;
  try {
    response = await fetcher(RUNTIME_CONFIG_URL, { cache: "no-store", headers: { Accept: "application/json" } });
  } catch {
    throw new RuntimeConfigError(`Could not load ${RUNTIME_CONFIG_URL}. Check the network and try again.`);
  }
 // Server SPA fallback (returns index.html when the file is missing) -> treat it as a missing file.
  const isHtml = (response.headers.get("content-type") ?? "").includes("text/html");
  if (response.status === 404 || (response.ok && isHtml)) return "not-found";
  if (!response.ok) {
    throw new RuntimeConfigError(`Could not load ${RUNTIME_CONFIG_URL} (HTTP ${response.status}).`);
  }
  let raw: unknown;
  try {
    raw = await response.json();
  } catch {
    throw new RuntimeConfigError(`${RUNTIME_CONFIG_URL} is not valid JSON.`);
  }
  applyRuntimeConfig(raw);
  return "loaded";
}
