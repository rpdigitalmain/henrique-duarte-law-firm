# Henrique Duarte Law Firm

[![CI](https://github.com/rpdigitalmain/henrique-duarte-law-firm/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/rpdigitalmain/henrique-duarte-law-firm/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&logoColor=white)
![Node.js 24](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)

A law firm website built with Vue 3, Vue Router, Sass, and Vite. The demo features Henrique Duarte, a fictional lawyer. The production image uses Nginx to serve the build.

## Requirements

- Node.js 24.12 or later, or Node.js 22.18 or later in the 22.x series, and npm.
- Docker with Compose to run the production container.
- `act` and a running Docker engine to run CI locally.

## Development

```sh
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Source files are in `src/`. Vite copies static files from `public/` into the build as-is.

Upload and select site images through the WordPress Media Library. Empty
fields and unavailable images use the bundled placeholder.

## Headless WordPress

The browser reads the four published WordPress collections under `/cms-api/` on
the site's own origin. Nginx forwards those reads to WordPress and shares cached
responses across visitors. Vite dev and preview forward the same path to Nginx.
The WordPress admin and media URLs continue to use the CMS host. Media returned
by WordPress needs a URL reachable from the browser.

### Local setup

1. Start WordPress from `henrique-duarte-cms` using its README.
2. Copy `.env.example` to `.env` if needed. Set `VITE_CMS_API_URL=/cms-api`
   if migrating from a direct WordPress URL.
3. Start the frontend container from this repository:

   ```sh
   docker compose -f docker-compose.yml -f compose.cms-local.yml up --build -d
   ```

   The override joins the existing CMS Docker network and contacts the
   `wordpress` service by name. Set `CMS_DOCKER_NETWORK` if the CMS Compose
   project uses a different network name. The two projects retain separate
   deployments. Stop the local gateway with the same Compose files and `down`.
4. Browse to `http://127.0.0.1:8080`, or run `npm run dev` in another terminal
   and browse to `http://localhost:5173` for live frontend edits. The WordPress
   panel is at `http://localhost:8081/wp-admin/` with the default CMS settings.

| Variable | Purpose | Default |
| --- | --- | --- |
| `VITE_CMS_API_URL` | Browser-facing base, embedded at build time. Restart Vite or rebuild the image after changing it. An empty value enables bundled content only. | `/cms-api` in Compose and `.env.example` |
| `CMS_PROXY_URL` | Nginx address for Vite dev and preview. Adjust it if `HOST_PORT` changes. | `http://127.0.0.1:8080` |
| `CMS_UPSTREAM_URL` | WordPress REST base reachable from Nginx, without a trailing slash. Changes take effect when the gateway container is recreated. | `http://host.docker.internal:8081/wp-json/wp/v2`, or `http://wordpress/wp-json/wp/v2` with the local override |
| `CMS_CACHE_TTL` | Nginx cache lifetime in duration syntax, such as `60s` or `2m`. Recreate the container to apply a change. | `60s` |
| `CMS_DNS_RESOLVER` | Resolver visible to the Nginx runtime. Set this to the appropriate resolver for a native installation. | `127.0.0.11` for Docker |

### Cache behavior and production

- Each complete public collection query has its own cache entry, including
  pagination. The gateway accepts the frontend's `GET` and `HEAD` queries for
  `pages`, `institutional-content`, `practice-areas`, and `questions` in the
  `view` context with `publish` status. It rejects credentials, other query
  shapes, writes, and other REST routes. WordPress continues to enforce public
  visibility and exclude password-protected records.
- Nginx caches successful JSON responses unless the upstream prohibits caching or
  sends `Set-Cookie`. A cache lock coordinates concurrent misses. After expiry,
  one background request refreshes the entry while readers receive the last
  response. Nginx can also use that response on connection failures, timeouts,
  and selected upstream 5xx errors. Entries may be evicted after an hour of
  inactivity or when the 64 MiB limit is reached. `X-CMS-Cache` shows the result
  for proxied requests.
- The Vue app renders bundled content immediately. Successful refreshes on
  navigation update the reactive state consumed by the views and SEO. A failed
  refresh preserves the currently rendered content. If Nginx has no response to
  serve on the first load, the bundled defaults remain visible.
- On self-hosted deployments, set `CMS_UPSTREAM_URL` to the production REST
  base, typically on a separate HTTPS CMS host. Keep it reachable from Nginx.
  With native Nginx, render `nginx.conf` by substituting only the three `CMS_*`
  variables shown in the template, preserve Nginx's own variables, and adjust
  the certificate bundle path if necessary. Run `nginx -t` before reloading.
- With Cloudflare in front of the site, keep `/cms-api/*` on **Bypass cache**
  if broader Cache Rules are present. Nginx is the shared API cache and sends
  `Cache-Control: no-store` downstream so the TTL is applied once. Cloudflare
  can cache versioned `/assets/*` using the origin headers. Keep WordPress
  admin, login and REST routes outside any broad cache rules on the CMS host.
  See [Cloudflare Origin Cache Control](https://developers.cloudflare.com/cache/concepts/cache-control/).

SEO title and description are updated on client-side navigation and when CMS
content arrives. Crawlers need to execute JavaScript to see those values.

Run `npm run test:unit` for the REST adapter and `npm run test:cms-cache` with
Docker running to exercise Nginx against an isolated origin. The latter covers
concurrent reads, rejected requests, an outage with and without a cached entry,
and recovery. To exercise the browser against the running gateway and seeded
WordPress, set `VITE_CMS_API_URL=/cms-api` in the shell and run
`npm run test:e2e -- test/e2e/cms.spec.js`. The rest of the browser suite targets
the bundled demo or an unchanged seed. To export the schema and seed as UTF-8 on
any platform, use Node directly:

```sh
node --input-type=module -e "import fs from 'node:fs'; import {execFileSync} from 'node:child_process'; fs.writeFileSync('../henrique-duarte-cms/content.json', execFileSync(process.execPath, ['scripts/export-cms-content.js']))"
```

## Build and preview

```sh
npm run build
npm run preview
```

Vite writes the production build to `dist/`. Open the local preview at [http://localhost:4173](http://localhost:4173).

### Docker

```sh
docker compose up --build -d
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080). To change the host port, set `HOST_PORT` in your environment or in a `.env` file next to the Compose file. For example, use `HOST_PORT=8081`.

The Dockerfile builds the frontend with Node.js and copies `dist/` into an unprivileged Nginx image. Nginx serves `index.html` when visitors open frontend routes directly.

Run `docker compose down` to stop and remove the container.

## Checks

```sh
npm run lint
npm run build
```

ESLint checks JavaScript files and Vue components. GitHub Actions runs lint, unit tests, the build, and end-to-end tests on Windows and Linux for pull requests and for pushes to `main` and `develop`. The matrix covers Node.js 22.18.0 and 24.12.0. A dedicated Linux security job audits production dependencies and checks the Nginx container. Pull requests include dependency review.

### End-to-end tests

```sh
npx playwright install chromium
npm run test:e2e
```

Playwright starts the Vite development server locally and runs the tests in `test/e2e/` using Chromium. In CI, Playwright serves the production build from the previous step.

### Nginx security tests

Start the production container with `docker compose up --build --wait`, then
run `npm run test:security`. The tests check response headers and confirm
that hidden paths and missing assets return HTTP 404. CI runs the same tests
against its production container.

### Performance tests

With Chrome installed, run `npm run test:performance` to audit the production Home and Gallery pages. npm fetches the pinned Lighthouse CI CLI on first use. Each URL gets three mobile runs. Median LCP above 2.5 seconds and CLS above 0.1 produce warnings while the baseline is established. Reports are written to `.lighthouseci/reports/` and retained as GitHub Actions artifacts for seven days.

Run `npx playwright install chromium` once, then `npm run test:performance:budgets`.
The suite builds the site and opens each route three times in fresh Chromium
contexts at a mobile viewport. It blocks Google Fonts and uses an
unthrottled local preview. The initial regression budgets are 85 kB of
JavaScript and 8 kB of CSS (gzip estimates for requested assets), and a
2-second median from navigation start until the test observes a visible heading.

### Run CI locally with act

With Docker running, execute these commands from the repository root.

```sh
act push -j checks
act pull_request -j checks
act push -j security
```

The `.actrc` file maps the `ubuntu-latest` runner to the `catthehacker/ubuntu:act-24.04` image. On the first run, `act` downloads that image.
