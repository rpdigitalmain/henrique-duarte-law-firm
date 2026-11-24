# Changelog

This file records notable changes to Henrique Duarte Law Firm.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Versions follow [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Initial Vue 3, Vite, and ESLint setup.
- Six pages built with Vue Router and shared components for navigation, contact, and frequently asked questions.
- A floating WhatsApp button, a sticky header, and scroll reveal animations.
- Docker Compose configuration and an Nginx production image.
- GitHub Actions workflow for lint, build, and end-to-end tests.
- Playwright coverage for navigation, the FAQ, and the mobile menu using Chromium and the production build in CI.
- Local CI configuration for `act`.

### Changed

- Replaced Tailwind CSS with Sass organized into base, layout, component, and page styles.
- Translated the site, documentation, and primary URLs into English.

[Unreleased]: #unreleased
