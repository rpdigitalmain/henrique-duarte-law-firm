import { expect, test } from '@playwright/test'
import { imageBaseUrl } from '../../src/app/config/images.js'
import { homeLink, links } from '../../src/app/config/navigation.js'

test.beforeEach(async ({ page }) => {
  await page.route('https://fonts.googleapis.com/**', route => route.abort())
  await page.route(imageBaseUrl + '/**', route => route.abort())
})

const viewports = [
  { name: 'small phone', width: 320, height: 568 },
  { name: 'landscape phone', width: 667, height: 320 },
  { name: 'portrait tablet', width: 768, height: 1024 },
  { name: 'landscape tablet', width: 1024, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
]

for (const { name, width, height } of viewports) {
  test('fits every route within the ' + name + ' viewport', async ({ page }) => {
    await page.setViewportSize({ width, height })

    for (const { to } of [homeLink, ...links]) {
      await page.goto(to)
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      const { clientWidth, scrollWidth } = await page.locator('html').evaluate(element => ({
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
      }))
      expect(scrollWidth, to + ' at ' + width + 'px').toBeLessThanOrEqual(clientWidth)
    }
  })
}

test('keeps all mobile navigation links reachable in landscape', async ({ page }) => {
  await page.setViewportSize({ width: 667, height: 320 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Menu' }).click()

  const navigation = page.locator('#main-navigation')
  const lastLink = navigation.getByRole('link', { name: 'Contact', exact: true })
  await lastLink.scrollIntoViewIfNeeded()
  await expect(lastLink).toBeInViewport({ ratio: 1 })
  const bounds = await navigation.boundingBox()
  expect(bounds.y + bounds.height).toBeLessThanOrEqual(321)
  await lastLink.click()
  await expect(page).toHaveURL('/contact')
  await expect(navigation).toBeHidden()
})
