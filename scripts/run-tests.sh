#!/usr/bin/env bash
set -euo pipefail

npm install
npx playwright install --with-deps
npm run build
npm run lint
npm run smoke
npm run allure:generate
