# Changelog

This file records notable changes to Henrique Duarte Law Firm.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [1.0.0] - 2026-11-28

### Added

- Six responsive pages built with Vue 3, Vue Router, Vite, and Sass.
- A featured carousel, office gallery, expandable FAQ, and demonstration contact form.
- A sticky header, mobile navigation, a floating WhatsApp shortcut, and scroll animations with reduced-motion support.
- Shared design tokens, local image placeholders, and configurable image sources.
- A production Nginx image, Docker Compose configuration, and local CI support through act.
- GitHub Actions workflows for lint, build, unit tests, end-to-end tests, and Lighthouse performance checks.
- Search and social sharing metadata in the HTML entry point.

### Changed

- Organized the frontend by domain, with separate application and shared UI layers.
- Load full-color WebP photography and the two HD logo variants from the public Cloudflare R2 `images/` prefix. Missing assets fall back to local placeholders.
- Use a green brand palette, neutral backgrounds, and English color tokens in a Sass partial.
- The floating WhatsApp link uses a fictional demonstration number.
