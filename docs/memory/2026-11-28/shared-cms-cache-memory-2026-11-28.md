# Shared CMS cache — 2026-11-28

- Nginx owns the 60-second shared cache for public WordPress collection reads. The browser uses `/cms-api` and Vite forwards that path to Nginx during development and preview. Vue retains its rendered content and retries on route changes.
- The Nginx route accepts only public collection queries and strips client headers before proxying. Cold entries use a lock. Expired entries can be served while one background request refreshes them, including when the WordPress hostname temporarily stops resolving.
- `compose.cms-local.yml` connects the frontend container to the existing CMS network. Production uses `CMS_UPSTREAM_URL` to reach an independently hosted WordPress instance. The frontend README documents environment variables, migration, and Cloudflare Cache Rules.
- Verified `npm run lint`, `npm run build`, `npm run test:unit`, Compose configuration, the six Home browser tests, and the simulated CMS outage and recovery browser test. `npm run test:cms-cache` requires Docker daemon access, which the Windows execution account was denied. The integration test is also wired into the Linux CI job.
