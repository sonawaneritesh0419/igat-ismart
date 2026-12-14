import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

// Vitest: Unit, hook, and component tests. Reuses Vite aliases and plugins.
// Tests always run in mock mode, so no backend is required.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      include: ["src/**/*.test.{ts,tsx}"],
      setupFiles: ["./vitest.setup.ts"],
      env: { VITE_USE_MOCK: "true", VITE_API_BASE_URL: "", VITE_MOCK_REAL_PATHS: "" },
      testTimeout: 15_000,
    },
  }),
);
