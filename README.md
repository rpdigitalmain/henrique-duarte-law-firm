<p align="center">
  <img src="https://pub-a7f602143c7d4144b5b73a8f3a64febf.r2.dev/images/image-logo-dark.webp" alt="Henrique Duarte logo with interlocking H and D initials" width="180" />
</p>

<h1 align="center">Henrique Duarte Law Firm</h1>

<p align="center">
  A responsive law firm website for a fictional practice in Belo Horizonte, Brazil.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&amp;logoColor=white" alt="Vue 3" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&amp;logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Node.js-22.18%2B%20%7C%2024.12%2B-339933?logo=node.js&amp;logoColor=white" alt="Node.js 22.18 or 24.12 and later supported releases" />
  <img src="https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&amp;logoColor=white" alt="Docker Compose" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license" /></a>
  <a href="https://github.com/rupasoftware/henrique-duarte-law-firm/actions/workflows/ci.yml"><img src="https://github.com/rupasoftware/henrique-duarte-law-firm/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status on main" /></a>
</p>

---

## Overview

The site presents a fictional family law and contracts practice through six pages: Home, Services, About, Gallery, FAQ, and Contact. It includes responsive navigation, a demonstration contact form, a fictitious WhatsApp number, and Portuguese URL aliases for existing bookmarks.

Vue Router handles navigation, Vite and Sass build the frontend, and Nginx serves the production bundle. Photography and logos load from Cloudflare R2 with bundled placeholders as a fallback.

## Contents

- [Local Installation](#local-installation)
- [Build and Deployment](#build-and-deployment)
- [Project Configuration](#project-configuration)
- [Project Structure](#project-structure)
- [Development](#development)
- [Continuous Integration](#continuous-integration)
- [License](#license)

---

## Local Installation

Use Node.js **22.18 or later in the 22.x series**, or **24.12 or later**, with npm. From the repository root:

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). Docker and `act` are needed only for the relevant container and local CI checks below. If Windows PowerShell blocks npm's script launcher, use `npm.cmd`.

---

## Build and Deployment

### Preview the Production Build

```sh
npm run build
npm run preview
```

The build writes to `dist/`. Open [localhost:4173](http://localhost:4173) to preview it. A static host needs an SPA fallback to `index.html` for frontend routes. The included Nginx configuration handles that fallback and returns HTTP 404 for missing versioned assets.

### Run with Docker

With Docker running:

```sh
docker compose up --build --wait
```

Open [127.0.0.1:8080](http://127.0.0.1:8080). Set `HOST_PORT` in your environment or in a local `.env` file to change the published port. The Docker build compiles the frontend with Node.js and serves it from an unprivileged Nginx image. Run `docker compose down` to stop and remove the container.

---

## Project Configuration

The site reads WebP objects from the public R2 URL defined in [images.js](src/app/config/images.js). Upload assets under the `images/` prefix and keep their configured filenames.

| Slot | R2 object key |
|---|---|
| Header logo | `images/image-logo-light.webp` |
| Footer logo | `images/image-logo-dark.webp` |
| Home hero | `images/image-hero.webp` |
| Other photography | See the [asset manifest](src/app/config/images.js) |

Verify the logo and hero URLs on the public endpoint before deploying. If an object is unavailable, its slot displays a bundled placeholder. Set `remoteImagesEnabled` to `false` to use local placeholders throughout the site.

---

## Project Structure

| Path | Responsibility |
|---|---|
| [`src/app/`](src/app/) | Router, site configuration, header, footer, and floating WhatsApp link |
| [`src/domains/`](src/domains/) | Page components, content, and styles grouped by area |
| [`src/shared/`](src/shared/) | Reusable UI, directives, placeholders, and base styles |
| [`index.html`](index.html) | HTML entry point and metadata for search and social sharing |
| [`public/`](public/) | Static files copied into the build |
| [`nginx.conf`](nginx.conf) | SPA routing, cache headers, compression, and security headers |
| [`CHANGELOG.md`](CHANGELOG.md) | Version history and release changes |

---

## Development

| Task | Command |
|---|---|
| Run ESLint | `npm run lint` |
| Run unit tests | `npm run test:unit` |
| Build the production bundle | `npm run build` |
| Run browser tests | `npm run test:e2e` |
| Check mobile performance budgets | `npm run test:performance:budgets` |
| Audit Home and Gallery with Lighthouse | `npm run test:performance` |
| Check the running Nginx container | `npm run test:security` |

### Browser Tests

```sh
npx playwright install chromium
npm run test:e2e
```

Playwright starts Vite automatically. Local tests use the development server. CI tests the previously built production bundle.

### Nginx Checks

```sh
docker compose up --build --wait
npm run test:security
docker compose down
```

These tests check security headers and HTTP 404 responses for hidden paths and missing assets.

### Performance Checks

The budget suite runs each of the six pages three times in Chromium. It checks compressed JavaScript and CSS against 85 kB and 8 kB limits and measures the median time to a visible heading against a 2-second limit.

The Lighthouse audit requires Chrome and runs three mobile measurements for Home and Gallery. Median LCP above 2.5 seconds or CLS above 0.1 produces a warning. Reports are saved under `.lighthouseci/reports/`.

---

## Continuous Integration

[GitHub Actions](.github/workflows/ci.yml) runs lint, unit, build, and browser checks on Linux and Windows with Node.js 22.18 and 24.12. The Linux jobs also check the production Nginx container, audit production dependencies, and run Lighthouse. Pull requests audit the full npm lockfile, including development dependencies, and fail on high or critical findings.

With Docker running, use `act` to run the Linux jobs locally:

```sh
act push -j checks
act pull_request -j checks
act push -j security
```

The [local runner configuration](.actrc) uses `catthehacker/ubuntu:act-24.04`.

---

## License

The source code is released under the [MIT License](LICENSE).

---

<p align="center">
  <strong>Henrique Duarte Law Firm</strong>
  <br />
  <sub>Fictional law practice website · Maintained by <a href="https://github.com/rupasoftware">RUPA Software</a></sub>
</p>
