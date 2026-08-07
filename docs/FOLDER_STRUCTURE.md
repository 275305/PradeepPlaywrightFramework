# Folder Structure

This file documents the current repository layout and the responsibility of each folder.

## Root and Tooling Folders

- [.github](../.github): GitHub Actions workflows for CI, smoke, and regression runs.
- [.vscode](../.vscode): Editor settings and workspace configuration.
- [azure-pipelines](../azure-pipelines): Azure pipeline assets and shared pipeline organization.
- [jenkins](../jenkins): Jenkins pipeline definitions.
- [scripts](../scripts): Shell helpers such as `run-tests.sh`.
- [config](../config): Runtime configuration and environment resolution.
- [docs](../docs): Architecture, setup, contribution, and reference documentation.
- [resources](../resources): Static assets and environment resources.
- [test-data](../test-data): Shared credential and input data files.

## UI Framework Folders

- [actions](../actions): Legacy-compatible reusable UI action classes.
- [pages](../pages): Legacy-compatible page objects.
- [fixtures](../fixtures): Browser, page, action, and API fixtures.
- [support](../support): Base classes, factories, and world definitions.
- [test/UI](../test/UI): UI feature files, hooks, actions, pages, fixtures, and steps.
- [hooks](../hooks): Empty placeholder reserved for future top-level hook organization.

## API Framework Folders

- [test/API](../test/API): API feature files, hooks, schemas, payloads, models, fixtures, and steps.
- [src/framework/api](../src/framework/api): API clients, request/response models, validators, and helpers.
- [api](../api): Empty placeholder reserved for future top-level API assets.

## Shared Framework Folders

- [src/framework/assertions](../src/framework/assertions): Assertion helpers and verification utilities.
- [src/framework/logging](../src/framework/logging): Structured logging helpers for browser, API, execution, and performance output.
- [src/framework/reporting](../src/framework/reporting): Allure integration, attachments, environment data, execution summaries, screenshots, traces, and videos.
- [UtilityLibrary](../UtilityLibrary): Cross-cutting helpers for files, JSON, time, waits, random data, retry logic, screenshots, validation, and more.

## Generated Artifact Folders

- [reports](../reports): Cucumber JSON/HTML output, attachment files, environment data, and generated report inputs.
- [execution-summary](../execution-summary): Generated execution summary artifacts.
- [logs](../logs): Runtime logs.
- [downloads](../downloads): File download output captured during runs.
- [screenshots](../screenshots): Failure and evidence screenshots.
- [traces](../traces): Trace archives.
- [videos](../videos): Video artifacts.
- [allure-results](../allure-results): Raw Allure result files.
- [allure-report](../allure-report): Generated Allure report site.
- [dist](../dist): Build output when TypeScript compilation emits artifacts.
- [node_modules](../node_modules): Installed package dependencies.

## Notes

- The repository keeps generated output separate from source and test code.
- The current layout is intentionally preserved for backward compatibility.
- When adding new files, place them in the layer that owns the behavior instead of creating new top-level buckets.
