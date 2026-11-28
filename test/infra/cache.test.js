import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { env, pid } from 'node:process'
import { test } from 'node:test'
import { setTimeout } from 'node:timers/promises'
import { URL, fileURLToPath } from 'node:url'

const cwd = fileURLToPath(new URL('../../', import.meta.url))
const { fetch } = globalThis
const compose = (...args) => execFileSync('docker', [
  'compose', '-p', `cms-cache-test-${pid}`, '-f', 'docker-compose.yml', '-f', 'test/infra/compose.yml', ...args,
], { cwd, env: { ...env, HOST_PORT: '0' }, encoding: 'utf8', timeout: 180_000 })

test('Nginx shares public reads, serves stale during failure, and refreshes on recovery', async (t) => {
  t.after(() => compose('down', '--remove-orphans'))
  compose('up', '--build', '--wait', '--wait-timeout', '60')
  const gateway = `http://${compose('port', 'app', '8080').trim()}`
  const origin = `http://${compose('port', 'origin', '3000').trim()}`
  const path = (page = 1) => `/cms-api/pages?context=view&status=publish&per_page=100&page=${page}&_fields=id%2Cslug%2Cstatus%2Cacf&acf_format=standard&slug=home`
  const request = (page, options) => fetch(gateway + path(page), options)
  const state = async (mode) => {
    const response = await fetch(`${origin}/control${mode ? `?mode=${mode}` : ''}`, { method: mode ? 'POST' : 'GET' })
    return (await response.json()).hits
  }
  const read = async (page) => {
    const response = await request(page)
    assert.equal(response.status, 200)
    assert.equal(response.headers.get('X-WP-TotalPages'), '1')
    assert.equal(response.headers.get('Cache-Control'), 'no-store')
    return [response.headers.get('X-CMS-Cache'), (await response.json()).version]
  }

  const initial = await Promise.all(Array.from({ length: 8 }, () => read()))
  assert.equal(initial.filter(([cache]) => cache === 'MISS').length, 1)
  assert.ok(initial.every(([cache, version]) => ['MISS', 'HIT'].includes(cache) && version === 'v1'))
  assert.equal(await state(), 1)
  const head = await request(1, { method: 'HEAD' })
  assert.equal(head.status, 200)
  assert.equal(head.headers.get('X-CMS-Cache'), 'HIT')

  assert.equal((await request(1, { method: 'POST' })).status, 405)
  for (const headers of [{ Authorization: 'Bearer test' }, { Cookie: 'wordpress_logged_in=test' }, { 'X-WP-Nonce': 'test' }, { 'X-HTTP-Method-Override': 'DELETE' }]) {
    assert.equal((await request(1, { headers })).status, 403)
  }
  assert.equal((await fetch(gateway + path() + '&status=private')).status, 400)
  assert.equal((await fetch(gateway + '/cms-api/users')).status, 404)
  assert.equal(await state('offline'), 1)

  await setTimeout(2_100)
  const expired = await Promise.all(Array.from({ length: 8 }, () => read()))
  assert.ok(expired.every(([cache, version]) => ['STALE', 'UPDATING'].includes(cache) && version === 'v1'))
  assert.equal((await request(2)).status, 503)

  assert.equal(await state('v2'), 3)
  const [refreshStatus, staleVersion] = await read()
  assert.ok(['STALE', 'UPDATING'].includes(refreshStatus))
  assert.equal(staleVersion, 'v1')
  let refreshed
  for (let attempt = 0; attempt < 20; attempt++) {
    await setTimeout(50)
    refreshed = await read()
    if (refreshed[1] === 'v2') break
  }
  assert.deepEqual(refreshed, ['HIT', 'v2'])
  assert.deepEqual(await read(2), ['MISS', 'v2'])

  assert.equal(await state('private'), 5)
  assert.deepEqual(await read(3), ['MISS', 'private'])
  assert.deepEqual(await read(3), ['MISS', 'private'])
  assert.equal(await state(), 7)
})
