import { defineConfig, devices } from "@playwright/test";

const baseURL = process.env.BASE_URL ?? "https://skyzea1.github.io/sinyal-my/";

export default defineConfig({
  testDir: "./tests/live",
  timeout: 60_000,
  expect: { timeout: 12_000 },
  retries: 2,
  reporter: [["list"], ["html", { open: "never", outputFolder: "playwright-report-live" }]],
  use: { baseURL, trace: "retain-on-failure", screenshot: "only-on-failure" },
  projects: [{ name: "live-chromium", use: { ...devices["Desktop Chrome"] } }],
});
