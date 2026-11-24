import { expect, test } from '@playwright/test'
import { imageBaseUrl, images } from '../../src/data/site/images.js'

test.beforeEach(async ({ page }) => {
  await page.route('https://fonts.googleapis.com/**', route => route.abort())
  await page.route(imageBaseUrl + '/**', route => route.abort())
})

test('loads an available bucket image and uses the local placeholder for missing images', async ({ page }) => {
  const heroUrl = imageBaseUrl + '/' + images.hero
  await page.route(heroUrl, route => route.fulfill({
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>',
  }))
  await page.route(imageBaseUrl + '/' + images.contact, route => route.fulfill({ status: 404 }))

  await page.goto('/')
  const hero = page.locator('.hero-image')
  await expect(hero).toHaveAttribute('src', heroUrl)
  await expect(hero).toHaveJSProperty('naturalWidth', 8)

  const map = page.locator('.map-image')
  await expect(map).toHaveAttribute('src', /^(data:image\/svg\+xml|\/assets\/placeholder[-.])/)
  await expect(map).toHaveJSProperty('naturalWidth', 320)
})

test('changes the home highlight and follows its link', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Let’s talk before you decide.')

  const highlight = page.getByRole('button', { name: 'Show slide 2' })
  await highlight.click()
  await expect(highlight).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('What should you agree on before signing?')
  await page.getByRole('link', { name: 'Explore my services' }).click()
  await expect(page).toHaveURL('/services')
  await expect(page).toHaveTitle('Services | Henrique Duarte — Law Practice')
  await expect(page.locator('.legal-grid li')).toHaveCount(9)
})

test('serves internal pages directly and keeps the FAQ interactive', async ({ page }) => {
  for (const [path, heading] of [
    ['/about', 'I’m Henrique Duarte, based in Belo Horizonte.'],
    ['/gallery', 'A place to talk things through'],
    ['/faq', 'Questions before your first consultation'],
  ]) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
  }

  const faq = page.locator('.faq-layout')
  await expect(faq.locator('details')).toHaveCount(12)
  await faq.getByText('Can we meet by video?').click()
  await expect(faq.locator('details').nth(1)).toHaveAttribute('open', '')
  await expect(faq.locator('details').first()).not.toHaveAttribute('open', '')
})

test('opens the mobile menu and reaches contact from WhatsApp', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/sobre.html')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('I’m Henrique Duarte, based in Belo Horizonte.')

  const menu = page.getByRole('button', { name: 'Menu' })
  await menu.click()
  await expect(menu).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')

  await page.getByRole('link', { name: 'WhatsApp - go to contact' }).click()
  await expect(page).toHaveURL('/contact#contact')
  await expect(page.locator('.page-head')).toHaveClass(/is-scrolled/)

  const name = page.getByRole('textbox', { name: 'Name', exact: true })
  await expect(name).toHaveAttribute('required', '')
  await name.fill('Taylor')
  await expect(name).toHaveValue('Taylor')

  const phone = page.getByRole('textbox', { name: 'Phone' })
  await expect(phone).toHaveAttribute('type', 'tel')

  const topic = page.getByRole('combobox', { name: 'Topic' })
  await expect(topic).toHaveValue('')
  await topic.selectOption({ label: 'Contracts and agreements' })
  await expect(topic).toHaveValue('Contracts and agreements')

  const message = page.getByRole('textbox', { name: 'Message' })
  await message.fill('I would like to discuss a service agreement.')
  await expect(message).toHaveValue('I would like to discuss a service agreement.')

  await expect(page.getByRole('button', { name: 'Send' })).toBeDisabled()
})

test('keeps legacy contact bookmarks working', async ({ page }) => {
  await page.goto('/contato.html#contato')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('What would you like to discuss?')
  await expect(page.locator('#contact')).toBeInViewport()
  await expect(page.locator('.page-head')).toHaveClass(/is-scrolled/)
})

test('keeps scenario strips wide enough to loop and respects reduced motion', async ({ page }) => {
  await page.setViewportSize({ width: 2560, height: 900 })
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')

  const belts = page.locator('.reviews .belt')
  await expect(belts).toHaveCount(2)
  for (const belt of await belts.all()) {
    const strips = belt.locator('.strip')
    await expect(strips).toHaveCount(2)
    await expect(strips.last()).toHaveAttribute('aria-hidden', 'true')

    const [viewport, firstStrip, secondStrip] = await belt.evaluate(element => [
      element.clientWidth,
      ...Array.from(element.querySelectorAll('.strip'), strip => strip.offsetWidth),
    ])
    expect(firstStrip).toBeGreaterThanOrEqual(viewport)
    expect(secondStrip).toBe(firstStrip)
  }

  const track = belts.first().locator('.track')
  await expect(track).toHaveCSS('animation-iteration-count', 'infinite')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(track).toHaveCSS('animation-name', 'none')
})
