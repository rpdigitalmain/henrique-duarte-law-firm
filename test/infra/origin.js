import { createServer } from 'node:http'
import { setTimeout } from 'node:timers/promises'
import { URL } from 'node:url'

let mode = 'v1'
let hits = 0

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost')
  response.setHeader('Content-Type', 'application/json')
  if (url.pathname === '/control') {
    if (request.method === 'POST') mode = url.searchParams.get('mode')
    response.end(JSON.stringify({ hits }))
    return
  }
  if (url.pathname !== '/wp-json/wp/v2/pages') {
    response.writeHead(404).end()
    return
  }

  hits++
  const version = mode
  await setTimeout(300)
  if (version === 'offline') {
    response.writeHead(503).end()
    return
  }
  if (version === 'private') response.setHeader('Cache-Control', 'private, no-store')
  response.setHeader('X-WP-TotalPages', '1')
  response.end(JSON.stringify({ version }))
}).listen(3000, '0.0.0.0')
