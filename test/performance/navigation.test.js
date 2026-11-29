import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import { URL } from 'node:url'
import { gzipSync } from 'node:zlib'
import { chromium } from '@playwright/test'
import { preview } from 'vite'
import { imageBaseUrl } from '../../src/app/config/images.js'

const budgets = { script: 85_000, style: 8_000, headingMs: 2_000 }
const routes = ['/', '/services', '/about', '/gallery', '/faq', '/contact']
let server
let browser
let baseURL

before(async () => {
  server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
  baseURL = 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await chromium.launch({ channel: 'chromium', args: ['--disable-logging'] })
})

after(async () => {
  try {
    await browser?.close()
  } finally {
    await server?.close()
  }
})

async function measure(route) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
  try {
    await context.route('https://fonts.googleapis.com/**', request => request.abort())
    await context.route(imageBaseUrl + '/**', request => request.abort())
    const page = await context.newPage()
    const response = await page.goto(baseURL + route, { waitUntil: 'commit' })
    assert.equal(response.status(), 200)
    await page.locator('h1').waitFor({ state: 'visible' })
    const headingMs = await page.evaluate(() => globalThis.performance.now())
    await page.waitForLoadState('networkidle')
    const resources = await page.evaluate(() =>
      globalThis.performance.getEntriesByType('resource').map(entry => entry.name))
    const bytes = { script: 0, style: 0 }
    for (const resource of new Set(resources)) {
      const url = new URL(resource)
      if (url.origin !== baseURL) continue
      const type = url.pathname.endsWith('.js') ? 'script' : url.pathname.endsWith('.css') ? 'style' : null
      if (type) bytes[type] += gzipSync(await readFile(join('dist', url.pathname))).length
    }
    return { headingMs, bytes }
  } finally {
    await context.close()
  }
}

for (const route of routes) {
  test('cold mobile navigation to ' + route, async t => {
    const times = []
    for (let run = 0; run < 3; run++) {
      const { headingMs, bytes } = await measure(route)
      times.push(headingMs)
      for (const type of ['script', 'style']) {
        assert.ok(bytes[type] > 0 && bytes[type] <= budgets[type],
          route + ' loaded ' + bytes[type] + ' gzip bytes of ' + type + ' (limit ' + budgets[type] + ')')
      }
      if (run === 0) t.diagnostic('Gzip bytes: JS ' + bytes.script + ', CSS ' + bytes.style)
    }
    times.sort((a, b) => a - b)
    t.diagnostic('Median time to visible heading: ' + Math.round(times[1]) + ' ms')
    assert.ok(times[1] <= budgets.headingMs, 'Median exceeded ' + budgets.headingMs + ' ms')
  })
}
