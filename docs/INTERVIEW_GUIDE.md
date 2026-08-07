# Interview Guide

Use this guide to explain the framework in interviews or portfolio reviews.

## Framework Explanation

This repository is a layered enterprise automation framework built with Playwright, TypeScript, and Cucumber BDD. It supports UI and API testing in the same codebase, uses fixtures and hooks to centralize lifecycle behavior, and publishes enterprise-grade artifacts for debugging and reporting.

## Architecture Explanation

- Feature files describe behavior.
- Step definitions translate Gherkin into actions.
- Hooks control setup and teardown.
- Fixtures compose runtime dependencies.
- Pages and actions own browser intent.
- Framework services own logging, reporting, assertions, and API utilities.

## Why Playwright

- Fast execution and strong browser automation support.
- Stable cross-browser coverage.
- First-class tracing, video, and screenshot support.
- Good fit for parallel scenario execution.

## Why Cucumber

- Business-readable scenarios.
- Tag-based execution for smoke and regression subsets.
- Reusable step definitions across features.
- Easy mapping from requirements to automation.

## Why TypeScript

- Strong typing for page objects, fixtures, and API helpers.
- Better maintainability in larger frameworks.
- Easier refactoring across a layered codebase.
- Better editor support for enterprise-scale automation.

## Why the Action Layer

- It keeps reusable workflows separate from low-level page locators.
- It prevents step definitions from becoming procedural scripts.
- It makes shared flows easier to maintain across multiple features.

## Why the Factory Layer

- It centralizes object creation.
- It reduces duplicate wiring in step definitions.
- It makes dependency assembly easier to review and test.

## Why the Reporting Layer

- It captures execution evidence consistently.
- It keeps attachments and summaries away from test logic.
- It makes CI runs easier to debug after the fact.

## Why the API Layer

- It extends the framework beyond UI-only validation.
- It supports deterministic, fast validation of service behavior.
- It allows the same reporting model to cover both UI and API tests.

## Why Fixtures

- They expose runtime state in a controlled way.
- They simplify dependency injection into step definitions.
- They keep scenario state isolated and predictable.

## Why Hooks

- They own setup and teardown.
- They keep lifecycle behavior out of pages, actions, and step definitions.
- They are the right place to attach screenshots, traces, videos, and summaries.

## Common Interview Questions

- How does the framework keep browser state isolated between scenarios?
- How do page objects differ from actions in this design?
- How does the framework support both UI and API testing?
- How are artifacts collected without duplication?
- How does the framework behave in CI versus locally?

## Senior Automation Questions

- How would you scale this framework across multiple teams?
- How would you add contract testing or additional API layers?
- How would you introduce cloud execution or parallel matrix strategies?
- How would you keep the framework maintainable as feature count grows?
- How would you prevent flaky tests from affecting release confidence?

## Framework Trade-Offs

- More layers mean more structure, but also better maintainability.
- Cucumber improves readability, but step discovery needs disciplined organization.
- A local API mock server improves determinism, but it requires careful lifecycle ownership.
- Centralized hooks reduce duplication, but they must stay small and explicit.

## Best Practices To Mention

- Keep hooks centralized.
- Avoid direct locator use in step definitions.
- Reuse fixtures and factories.
- Keep test data external and explicit.
- Let the reporting layer own evidence collection.
- Keep CI commands aligned with local commands.
