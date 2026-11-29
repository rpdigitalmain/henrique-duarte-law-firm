import assert from 'node:assert/strict'
import test from 'node:test'
import { links, homeLink } from '../../src/app/config/navigation.js'
import { site, siteTitle } from '../../src/app/config/site.js'

test('navigation entries have distinct absolute paths and accessible labels', () => {
  const entries = [homeLink, ...links]
  const paths = entries.map(({ to }) => to)
  assert.equal(new Set(paths).size, entries.length)
  for (const { to, label } of entries) {
    assert.match(to, /^\/(?!\/)/)
    assert.ok(label.trim())
  }
})

test('the site title identifies the lawyer and practice', () => {
  assert.ok(siteTitle.includes(site.name))
  assert.ok(siteTitle.includes(site.practice))
})
