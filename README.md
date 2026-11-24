# Henrique Duarte Law Firm

[![CI](https://github.com/rpdigitalmain/henrique-duarte-law-firm/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/rpdigitalmain/henrique-duarte-law-firm/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&logoColor=white)
![Node.js 24](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)

A law firm website built with Vue 3, Vue Router, Sass, and Vite. The demo features a fictional lawyer. The production image uses Nginx to serve the build.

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

ESLint checks JavaScript files and Vue components. GitHub Actions runs lint, unit tests, the build, and end-to-end tests on Windows and Linux for pull requests and for pushes to `main` and `develop`. The matrix covers Node.js 22.18.0 and 24.12.0. Linux also checks production dependencies and builds the Docker image. Pull requests include dependency review.

### End-to-end tests

```sh
npx playwright install chromium
npm run test:e2e
```

Playwright starts the Vite development server locally and runs the tests in `test/` using Chromium. In CI, Playwright serves the production build from the previous step.

### Run CI locally with act

With Docker running, execute these commands from the repository root.

```sh
act push -j checks --matrix os:ubuntu-latest
act pull_request -j checks --matrix os:ubuntu-latest
```

The `.actrc` file maps the `ubuntu-latest` runner to the `catthehacker/ubuntu:act-24.04` image. On the first run, `act` downloads that image.
