import { defineConfig, devices } from '@playwright/test';

/**
 * Browser tests for the shell.
 *
 * The rest of the suite reads sources: it can prove a claim is written down, not that the page
 * works. These tests drive the real build in Chromium — deep links, the runner, the completion
 * signal, backup import/export, the keyboard bridge, offline reload and a phone viewport.
 *
 * The server is `vite preview` on its own port with the production headers from
 * `vite.config.ts`, so CSP problems and SPA-fallback mistakes surface here rather than in the
 * first deploy. `workers: 1` keeps the shared browser profile deterministic; each test still
 * gets a fresh context, so localStorage starts empty.
 */
export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  timeout: 45_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: 'http://127.0.0.1:4319',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command: 'npm run build && npx vite preview --port 4319 --strictPort --host 127.0.0.1',
    url: 'http://127.0.0.1:4319/',
    // Always start the server this run built. Reusing whatever was already on the port meant a
    // local run could pass against a build that no longer matched the working tree.
    reuseExistingServer: false,
    timeout: 180_000,
    stdout: 'ignore',
    stderr: 'pipe',
  },
});
