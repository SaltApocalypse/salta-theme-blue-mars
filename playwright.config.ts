import { existsSync, globSync } from 'node:fs'
import { homedir } from 'node:os'
import { chromium } from '@playwright/test'
const binary =
  process.env.GALLERY_CHROMIUM ??
  (existsSync(chromium.executablePath())
    ? undefined
    : globSync(
        homedir() +
          '/.cache/ms-playwright/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell',
      )
        .sort()
        .at(-1))
import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: 'tests',
  workers: 2,
  use: {
    launchOptions: { executablePath: binary },
    baseURL: 'http://127.0.0.1:5181',
    viewport: { width: 1280, height: 800 },
    actionTimeout: 5000,
  },
  webServer: {
    command: 'pnpm exec vite preview --host 127.0.0.1 --strictPort --port 5181',
    url: 'http://127.0.0.1:5181',
    reuseExistingServer: false,
  },
})
