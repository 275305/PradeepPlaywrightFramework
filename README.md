# PradeepGlobalPlaywrightFramework

PradeepGlobalPlaywrightFramework is an independent Playwright + TypeScript + Cucumber BDD automation framework for UI and API validation.

This repository is maintained for learning, demonstration, and portfolio purposes. It is modular, layered, reporting-rich, CI-friendly, and easy to extend without touching the core runtime flow.

## What It Covers

- UI automation built on Playwright, Cucumber, page objects, actions, fixtures, and hooks.
- API automation backed by a deterministic local mock server for repeatable validation.
- Rich reporting through Allure, Cucumber HTML output, logs, screenshots, traces, videos, and execution summaries.
- Multi-browser execution for Chromium, Firefox, WebKit, Chrome, and Edge.
- CI/CD support for GitHub Actions, Azure Pipelines, Jenkins, and Docker.

## Quick Links

- [Architecture](docs/ARCHITECTURE.md)
- [Execution Flow](docs/EXECUTION_FLOW.md)
- [Design Patterns](docs/DESIGN_PATTERNS.md)
- [Folder Structure](docs/FOLDER_STRUCTURE.md)
- [Developer Guide](docs/DEVELOPER_GUIDE.md)
- [Best Practices](docs/BEST_PRACTICES.md)
- [Interview Guide](docs/INTERVIEW_GUIDE.md)
- [Project Overview](PROJECT_OVERVIEW.md)
- [Roadmap](ROADMAP.md)
- [Changelog](CHANGELOG.md)
- [Badges](BADGES.md)

## Framework Overview

The execution model is intentionally stable:

1. Cucumber discovers feature files from `test/UI/features` and `test/API/features`.
2. Hooks initialize the browser or API server once per run and create isolated scenario state.
3. Fixtures compose pages, actions, and API helpers into reusable test context.
4. Assertions, logs, and reporters collect evidence without duplicating attachment paths.
5. CI/CD pipelines publish the same artifacts that local execution produces.

## Key Features

- Cucumber BDD for readable, business-oriented scenarios.
- Page Object Model with a separate Action layer for reusable workflows.
- Deterministic API coverage using a local mock server.
- Allure attachments for text, JSON, screenshots, traces, and videos.
- Config-driven execution through `ConfigReader` and environment variables.
- Parallel-ready Playwright configuration with browser matrix support.
- Backward-compatible layering that keeps hooks, fixtures, and reporters centralized.

## Technology Stack

- Playwright 1.44
- Cucumber JS 13
- TypeScript 5.6
- Allure reporting
- Axios for HTTP helpers
- dotenv for environment loading
- fs-extra, uuid, and supporting utility libraries

## Architecture Summary

The repository is organized around layered responsibilities rather than a single monolithic test harness. The high-level structure is documented in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), and the runtime sequence is documented in [docs/EXECUTION_FLOW.md](docs/EXECUTION_FLOW.md).

```mermaid
flowchart TB
	Feature[Feature files]
	Steps[Step definitions]
	Hooks[UI/API hooks]
	Fixtures[Fixtures]
	Pages[Page layer]
	Actions[Action layer]
	API[API helpers]
	Reporting[Reporting and logging]
	Config[ConfigReader and .env]
	CI[CI/CD pipelines]

	Feature --> Steps --> Hooks --> Fixtures
	Fixtures --> Pages
	Fixtures --> Actions
	Fixtures --> API
	Pages --> Reporting
	Actions --> Reporting
	API --> Reporting
	Config --> Hooks
	Config --> Fixtures
	CI --> Feature
	CI --> Reporting
```

## Folder Structure

The full folder map is documented in [docs/FOLDER_STRUCTURE.md](docs/FOLDER_STRUCTURE.md). At a glance:

- `actions/` and `pages/` contain legacy-compatible UI abstractions.
- `src/framework/` contains the reusable framework services for API, logging, reporting, and assertions.
- `support/` and `fixtures/` own dependency wiring and runtime composition.
- `test/UI/` and `test/API/` contain the feature-driven test suites.
- `UtilityLibrary/` contains shared cross-cutting helpers.
- `reports/`, `screenshots/`, `videos/`, `traces/`, `logs/`, and `execution-summary/` hold generated artifacts.

## Prerequisites

- Node.js 20 LTS or newer.
- Java 17 or newer for the Allure CLI.
- npm 10 or newer.
- Playwright browser dependencies installed locally or in CI.
- Git and a recent VS Code setup recommended for TypeScript and Cucumber support.

## Installation

```bash
npm ci
npx playwright install --with-deps
```

If you are setting the project up for the first time, copy `.env.example` to `.env` and adjust the environment values before running tests.

## Environment Setup

The main configuration is loaded by `config/configReader.ts`. Common values include:

- `ENV`
- `BASE_URL`
- `BROWSER`
- `HEADLESS`
- `TIMEOUT`
- `RETRY`
- `PARALLEL_WORKERS`
- `CUCUMBER_TAGS`
- `CUCUMBER_WORKERS`
- `CUCUMBER_RETRY`
- `VIDEO_ENABLED`
- `TRACE_ENABLED`
- `USERNAME`
- `PASSWORD`

The active environment controls which credential file is loaded from `test-data/`.

## Configuration

Current environment defaults are defined in `config/environmentConfig.ts` and the Playwright/Cucumber runners read from the same configuration source. That keeps local execution, CI, Docker, and browser-specific runs aligned.

## Execution Commands

Core commands:

```bash
npm test
npm run ui
npm run api
npm run build
npm run lint
npm run format
```

Scenario subsets:

```bash
npm run smoke
npm run regression
npm run sanity
```

Browser and debug runs:

```bash
npm run chrome
npm run firefox
npm run edge
npm run headed
npm run headless
npm run debug
```

Parallel execution:

```bash
CUCUMBER_WORKERS=2 npm test
PARALLEL_WORKERS=2 npm test
```

Reporting:

```bash
npm run allure:generate
npm run allure:open
```

## Smoke Execution

Smoke runs are tag-driven and optimized for fast validation:

```bash
npm run smoke
```

## Regression Execution

Regression runs are the broader enterprise validation set:

```bash
npm run regression
```

## API Execution

The API suite runs against the local mock server started by the API hooks:

```bash
npm run api
```

## Cross-Browser Execution

Browser-specific runs can be launched directly:

```bash
npm run chrome
npm run firefox
npm run edge
BROWSER=webkit npm test
```

## Parallel Execution

Set `PARALLEL_WORKERS` for Playwright and `CUCUMBER_WORKERS` for Cucumber when you want broader concurrency. The framework keeps scenario state isolated so parallelism does not change the runtime contract.

## Retry Execution

Retries are controlled by `RETRY` for Playwright and `CUCUMBER_RETRY` for Cucumber. The framework also uses retry-aware base page and action helpers for flaky UI interactions.

## Allure Report Generation

```bash
npm run allure:generate
npm run allure:open
```

Allure artifacts are written from the central reporting layer so screenshots, traces, and videos do not get duplicated across reporters.

## CI/CD Usage

- GitHub Actions: `.github/workflows/playwright.yml`, `.github/workflows/smoke.yml`, and `.github/workflows/regression.yml` run install, build, lint, test, and artifact upload steps.
- Azure Pipelines: `azure-pipelines.yml`, `azure-pipelines-smoke.yml`, and `azure-pipelines-regression.yml` provide equivalent pipeline entry points.
- Jenkins: `jenkins/Jenkinsfile` and `jenkins/pipeline.groovy` support parameterized execution.
- SonarQube: `sonar-project.properties` excludes generated artifacts and keeps analysis focused on source files.

## Docker Usage

```bash
docker build -t pradeepglobalplaywrightframework .
docker run --rm pradeepglobalplaywrightframework
```

The Docker image is based on the official Playwright runtime and installs the required browsers inside the container.

## Jenkins Usage

The Jenkins pipeline accepts parameters for browser, tag expression, environment, worker count, and retry behavior. It archives reports, Allure output, and execution artifacts after the run.

## Azure Pipelines Usage

The Azure pipelines install dependencies, install browsers, build the TypeScript project, run lint, execute tests, generate Allure output, and publish the reports as pipeline artifacts.

## GitHub Actions Usage

The GitHub Actions workflows provide the same enterprise flow in a public-repo-friendly format: checkout, Node setup, dependency install, browser install, build, lint, execution, and artifact upload.

## Troubleshooting

- If the editor reports undefined Cucumber steps but `npm test` passes, restart the TypeScript/Cucumber language service or reload VS Code.
- If browser launch fails, rerun `npx playwright install --with-deps`.
- If Allure generation fails, confirm that Java 17+ is installed and available on the path.
- If the API suite cannot connect, verify that nothing else is already using `http://localhost:3001`.
- If artifacts are missing, confirm that the relevant output directories are not excluded by your local environment.

## Future Roadmap

See [ROADMAP.md](ROADMAP.md) for the forward-looking backlog.

## Contribution Guide

See [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md), [docs/DEVELOPER_GUIDE.md](docs/DEVELOPER_GUIDE.md), and [docs/BEST_PRACTICES.md](docs/BEST_PRACTICES.md).

## License

No license file is currently committed. Add one before publishing the repository publicly.
