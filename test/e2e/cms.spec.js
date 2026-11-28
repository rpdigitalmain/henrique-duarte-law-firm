import { env } from 'node:process'
import { URL } from 'node:url'
import { expect, test } from '@playwright/test'

const api = env.VITE_CMS_API_URL?.replace(/\/+$/, '')
test.skip(!api, 'Set VITE_CMS_API_URL to exercise the CMS in the browser.')

function cmsRequest(baseURL, collection = '') {
  const prefix = new URL(`${api}/${collection}`, baseURL).href
  return (url) => url.href.startsWith(prefix)
}

test('renders edited ACF content and SEO without breaking legacy navigation', async ({ page, baseURL }) => {
  await page.route(cmsRequest(baseURL, 'pages?'), async (route) => {
    const response = await route.fetch()
    const records = await response.json()
    const about = records.find(({ slug }) => slug === 'about')
    expect(about.acf.about.hero.title).toBeTruthy()
    about.acf.about.hero.title = 'An updated biography'
    about.acf.seo = { title: 'SEO from WordPress', description: 'An edited page description.' }
    await route.fulfill({ response, json: records })
  })
  await page.goto('/sobre.html')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('An updated biography')
  await expect(page).toHaveTitle('SEO from WordPress')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', 'An edited page description.')
})

test('uses bundled content during a cold outage and recovers on navigation', async ({ page, baseURL }) => {
  const matchesCMS = cmsRequest(baseURL)
  await page.route(matchesCMS, (route) => route.fulfill({ status: 503 }))
  const unavailable = page.waitForResponse((response) => matchesCMS(new URL(response.url())))
  await page.goto('/services', { waitUntil: 'domcontentloaded' })
  expect((await unavailable).status()).toBe(503)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Family law, contracts, and agreements')
  await expect(page.getByRole('status')).toBeEmpty()
  await expect(page.locator('.legal-grid li')).toHaveCount(9)

  await page.unroute(matchesCMS)
  await page.route(matchesCMS, async (route) => {
    const institution = [{ slug: 'institutional', status: 'publish', acf: { site: { name: 'Recovered CMS' } } }]
    const records = new URL(route.request().url()).pathname.endsWith('/institutional-content') ? institution : []
    await route.fulfill({ json: records })
  })
  await page.locator('header a[href="/about"]').first().click()
  await expect(page.locator('footer')).toContainText('Recovered CMS')
})

test('uses WordPress media and falls back when a CMS image fails', async ({ page, baseURL }) => {
  const upload = new URL('/wp-content/uploads/test-banner.svg', baseURL).href
  await page.route(upload, route => route.fulfill({
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"/>',
  }))
  await page.route(cmsRequest(baseURL, 'pages?'), async (route) => {
    const response = await route.fetch()
    const records = await response.json()
    const home = records.find(({ slug }) => slug === 'home')
    home.acf.media.hero = { url: upload, alt: 'Office banner' }
    await route.fulfill({ response, json: records })
  })

  await page.goto('/')
  const banner = page.locator('.hero-image')
  await expect(banner).toHaveAttribute('alt', 'Office banner')
  await expect(banner).toHaveJSProperty('naturalWidth', 640)

  await page.unroute(upload)
  await page.route(upload, route => route.abort())
  await page.reload()
  await expect(banner).toHaveAttribute('alt', 'Office banner')
  await expect(banner).toHaveJSProperty('naturalWidth', 320)
})

