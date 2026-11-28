import assert from 'node:assert/strict'
import test from 'node:test'
import { createWordPressSource } from '../../src/content/wordpress.js'

const { Response } = globalThis
const published = (slug, acf) => ({ slug, status: 'publish', acf })
const settings = [
  published('institutional', {
    site: { name: 'Example Practice', whatsapp: '5531999999999', instagram: 'javascript:alert(1)' },
    links: { item_1: { label: 'Our services', to: '//invalid.example' } },
    media: { logo: { url: 'https://cms.example/office.webp', alt: 'Office' } },
  }),
]

test('WordPress source adapts published content and delegates freshness to the gateway', async () => {
  const calls = []
  const source = createWordPressSource('https://cms.example/wp-json/wp/v2/', {
    fetcher: async (url, options) => {
      calls.push(url)
      assert.equal(options.credentials, 'omit')
      assert.equal(url.searchParams.get('status'), 'publish')
      assert.equal(url.searchParams.get('acf_format'), 'standard')
      const resource = url.pathname.split('/').at(-1)
      const page = url.searchParams.get('page')
      const records = {
        pages: [published('home', { seo: { title: 'Editorial title' }, slides: { item_3: { title: 'CMS headline' } } })],
        'institutional-content': settings,
        'practice-areas': [published('contracts', { category: 'Contracts', heading: 'Review', description: 'Review text' })],
        questions: page === '1'
          ? [published('published', { question: 'First?', answer: 'Yes.' }), { status: 'draft', acf: { question: 'Hidden?', answer: 'Yes.' } }]
          : [published('second', { question: 'Second?', answer: 'Also yes.' })],
      }
      return new Response(JSON.stringify(records[resource]), { headers: { 'X-WP-TotalPages': resource === 'questions' ? '2' : '1' } })
    },
  })

  const content = await source.read()
  assert.deepEqual(await source.read(), content)
  assert.equal(calls.length, 10)
  assert.equal(content.slides.at(-1).title, 'CMS headline')
  assert.equal(content.seo.home.title, 'Editorial title')
  assert.equal(content.links[0].label, 'Our services')
  assert.equal(content.links[0].to, '/services')
  assert.equal(content.site.instagram, '')
  assert.equal(content.site.name, 'Example Practice')
  assert.deepEqual(content.images.logo, { url: 'https://cms.example/office.webp', alt: 'Office' })
  assert.equal(content.services[0].items[0].title, 'Review')
  assert.deepEqual(content.faq.map(({ question }) => question), ['First?', 'Second?'])
})

test('WordPress source allows retry after an API failure and preserves empty published collections', async () => {
  let healthy = false
  const source = createWordPressSource('https://cms.example/wp-json/wp/v2', {
    fetcher: async (url) => {
      if (!healthy) return new Response(null, { status: 503 })
      return Response.json(url.pathname.endsWith('/institutional-content') ? settings : [])
    },
  })
  await assert.rejects(source.read(), /503/)
  healthy = true
  const content = await source.read()
  assert.deepEqual(content.services, [])
  assert.deepEqual(content.faq, [])
})

test('invalid API configuration rejects consistently across retries', async () => {
  const source = createWordPressSource('invalid')
  await assert.rejects(source.read())
  await assert.rejects(source.read())
})

