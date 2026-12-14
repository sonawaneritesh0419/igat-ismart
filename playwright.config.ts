import { defineConfig, devices } from "@playwright/test";

// Playwright : End-to-end tests always run in mock mode (no backend required).
// To run: Execute npx playwright install once, then run npm run e2e.
const PORT = 5180;

// Optional: Use an already installed Chrome browser by setting PW_CHROMIUM_PATH (for example, in CI).
const executablePath = process.env.PW_CHROMIUM_PATH;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  workers: 1, // Uses a mock session in the browser; running tests one by one makes them easier and more stable.
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    ...(executablePath ? { launchOptions: { executablePath } } : {}),
  },

  // Three viewport sizes : desktop, tablet, and mobile.
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1366, height: 900 } } },
    { name: "tablet", use: { ...devices["Desktop Chrome"], viewport: { width: 768, height: 1024 } } },
    { name: "mobile", use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 } } },
  ],
  webServer: {
    command: `npm run dev -- --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: { VITE_USE_MOCK: "true", VITE_MOCK_REAL_PATHS: "" },
  },
});
