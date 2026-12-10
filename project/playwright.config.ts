import { defineConfig, devices } from "@playwright/test";

const port = process.env.PORTFOLIO_TEST_PORT ?? "4321";
const baseURL = "http://127.0.0.1:" + port;
const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
const browser = process.env.PLAYWRIGHT_BROWSER ?? "chromium";

export default defineConfig({
  testDir: "tests/e2e",
  workers: 1,
  reporter: "list",
  use: {
    ...devices[
      browser === "firefox"
        ? "Desktop Firefox"
        : browser === "webkit"
          ? "Desktop Safari"
          : "Desktop Chrome"
    ],
    baseURL,
    trace: "retain-on-failure",
    ...(executablePath && browser === "chromium"
      ? { launchOptions: { executablePath } }
      : {}),
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port " + port,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 30_000,
  },
});
