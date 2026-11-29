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

## Source layout

- `src/app/` contains the router, site configuration, and global layout.
- `src/domains/` groups page components, content, and styles by area. Shared
  practice and consultation content belongs to `services`, and the reusable
  FAQ and contact components belong to their respective domains.
- `src/shared/` contains reusable UI, directives, images, and base styles.
  `src/shared/styles/main.scss` assembles the stylesheets in cascade order.

## Images

The site loads images from the public R2 bucket under `images/`. Use the object
names in `src/app/config/images.js`. Missing images use the bundled placeholder.
Set `remoteImagesEnabled` to `false` in that file to use placeholders for all images.

Upload `images/image-logo-light.webp` for the header and
`images/image-logo-dark.webp` for the footer. Verify both objects and the hero
image on the public endpoint before deploying.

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
