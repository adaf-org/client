import { defineConfig, devices } from "@playwright/test"

/**
 * End-to-end tests (tests/e2e).
 *
 * - E2E_BASE_URL: site to test (default http://localhost:3000, e.g. `npm run dev`).
 * - E2E_START=1: build is already done; start it with `npm run start` first (CI).
 * - PW_CHANNEL=chrome: use the installed Google Chrome instead of downloading
 *   Playwright's Chromium (handy on slow connections).
 */
const baseURL = process.env.E2E_BASE_URL ?? "http://localhost:3000"

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 90_000,
  expect: { timeout: 15_000 },
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 1,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        ...(process.env.PW_CHANNEL ? { channel: process.env.PW_CHANNEL } : {}),
      },
    },
  ],
  webServer: process.env.E2E_START
    ? {
        command: "npm run start",
        url: `${baseURL}/fr`,
        timeout: 120_000,
        reuseExistingServer: false,
      }
    : undefined,
})
