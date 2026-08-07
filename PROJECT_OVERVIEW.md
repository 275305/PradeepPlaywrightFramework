# Project Overview

PradeepGlobalPlaywrightFramework is an independent automation repository built with Playwright, TypeScript, Cucumber BDD, and Allure reporting.

## Purpose

The goal of the repository is to provide a reusable automation foundation that supports UI and API testing with clear separation of concerns, deterministic execution, and CI-friendly reporting.

## What Makes It Portfolio-Ready

- Layered architecture with pages, actions, fixtures, hooks, utilities, and framework services.
- UI and API test coverage in the same codebase.
- Reporting-first execution with screenshots, traces, videos, logs, and summaries.
- Browser matrix support and pipeline-ready commands.
- Documentation that explains how the framework is assembled and extended.

## Core Entry Points

- [README.md](README.md)
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
- [docs/EXECUTION_FLOW.md](docs/EXECUTION_FLOW.md)
- [docs/FOLDER_STRUCTURE.md](docs/FOLDER_STRUCTURE.md)
- [docs/DEVELOPER_GUIDE.md](docs/DEVELOPER_GUIDE.md)

## Operational Model

1. Read configuration through `config/configReader.ts`.
2. Load UI and API feature files through Cucumber.
3. Initialize browser or API state through hooks and fixtures.
4. Execute reusable page, action, and API helpers.
5. Publish the same evidence locally and in CI.

## Audience

- Automation engineers who need a stable Playwright starter framework.
- Interviewers reviewing architecture, design patterns, and maintainability.
- Teams that want a Playwright + Cucumber reference implementation.
