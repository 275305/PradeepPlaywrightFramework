# Setup Guide

Use this guide for a quick local bootstrap. The expanded repository overview lives in [../README.md](../README.md) and [ARCHITECTURE.md](ARCHITECTURE.md).

This repository is an independent learning, demonstration, and portfolio project.

## Prerequisites

- Node.js 20 LTS or newer.
- Java 17 or newer for Allure generation.
- npm 10 or newer.
- Playwright browser dependencies.

## Installation

```bash
npm ci
npx playwright install --with-deps
```

## Environment Variables

Copy [.env.example](../.env.example) to `.env` and update the values for your target environment.

Common runtime flags:

```bash
ENV=local
BASE_URL=http://localhost:3000
BROWSER=chromium
HEADLESS=true
TIMEOUT=60000
RETRY=1
PARALLEL_WORKERS=1
CUCUMBER_WORKERS=1
CUCUMBER_RETRY=1
VIDEO_ENABLED=true
TRACE_ENABLED=true
```

## Common Commands

```bash
npm run build
npm test
npm run smoke
npm run regression
npm run api
npm run allure:generate
```

## Docker

```bash
docker build -t pradeepglobalplaywrightframework .
docker run --rm pradeepglobalplaywrightframework
```

## Cross-Browser Validation

```bash
npm run chrome
npm run firefox
npm run edge
BROWSER=webkit npm test
```

## Notes

- Use `npx playwright install --with-deps` on Linux runners and containers.
- Use `npm run headed` when you need to inspect UI behavior locally.
- Use `npm run api` when you want the API mock server and API scenarios only.
