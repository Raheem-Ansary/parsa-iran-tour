import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 45000,
  use: {
    baseURL: process.env.TEST_ORIGIN || "http://127.0.0.1:3000",
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
});
