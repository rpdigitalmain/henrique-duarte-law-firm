import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { defineConfig } from '@playwright/test'

const host = '127.0.0.1'
const port = 4174
const baseURL = `http://${host}:${port}`
const isCI = Boolean(process.env.CI)

export default defineConfig({
  testDir: './test/e2e',
  testMatch: '**/*.spec.js',
  outputDir: join(tmpdir(), 'henrique-duarte-law-firm-playwright'),
  preserveOutput: 'never',
  forbidOnly: isCI,
  use: {
    baseURL,
    browserName: 'chromium',
    channel: 'chromium',
    launchOptions: {
      args: ['--disable-logging'],
    },
  },
  webServer: {
    command: `npm run ${isCI ? 'preview' : 'dev'} -- --host ${host} --port ${port} --strictPort`,
    url: baseURL,
    env: { VITE_CMS_API_URL: process.env.VITE_CMS_API_URL ?? '' },
  },
})
