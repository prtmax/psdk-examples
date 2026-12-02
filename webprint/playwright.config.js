import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './test',
  workers: 1,
  use: { baseURL: 'https://127.0.0.1:4173', ignoreHTTPSErrors: true },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: 'https://127.0.0.1:4173',
    ignoreHTTPSErrors: true,
  },
})
