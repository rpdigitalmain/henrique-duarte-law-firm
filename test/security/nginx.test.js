import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { test } from 'node:test'

function request(path) {
  const result = spawnSync('docker', [
    'compose', 'exec', '-T', 'app',
    'wget', '-S', '-O', '-', 'http://127.0.0.1:8080' + path,
  ], { encoding: 'utf8', timeout: 10_000 })

  if (result.error) throw result.error
  const status = result.stderr.match(/(?:^\s*|server returned error: )HTTP\/\S+ (\d{3})\b/m)
  assert.ok(status, 'No HTTP response for ' + path + '\n' + result.stderr)

  const headers = new Map(
    Array.from(result.stderr.matchAll(/^\s+([\w-]+): ([^\r\n]+)/gm),
      ([, name, value]) => [name.toLowerCase(), value.trim()]),
  )
  return { status: Number(status[1]), headers, body: result.stdout }
}

function assertSecurityHeaders(headers) {
  assert.equal(headers.get('x-content-type-options'), 'nosniff')
  assert.equal(headers.get('x-frame-options'), 'DENY')
  assert.equal(headers.get('referrer-policy'), 'strict-origin-when-cross-origin')
}

test('Nginx sends security headers for SPA routes and versioned assets', () => {
  const page = request('/about')
  assert.equal(page.status, 200)
  assert.match(page.headers.get('content-type') ?? '', /^text\/html\b/)
  assertSecurityHeaders(page.headers)

  const entry = page.body.match(/src="(\/assets\/[^"]+\.js)"/)
  assert.ok(entry, 'The production HTML should reference a JavaScript entry asset')
  const asset = request(entry[1])
  assert.equal(asset.status, 200)
  assert.match(asset.headers.get('content-type') ?? '', /^(application|text)\/javascript\b/)
  assertSecurityHeaders(asset.headers)
})

test('Nginx rejects hidden paths and missing assets before the SPA fallback', () => {
  for (const path of ['/.git/config', '/.env', '/assets/.env', '/assets/missing.js']) {
    const response = request(path)
    assert.equal(response.status, 404, path)
  }
})
