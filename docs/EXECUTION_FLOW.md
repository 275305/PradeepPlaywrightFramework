# Execution Flow

This document explains how a Cucumber run moves through the framework lifecycle.

## Lifecycle Diagram

```mermaid
sequenceDiagram
  participant C as Cucumber
  participant UI as UI Hooks
  participant API as API Hooks
  participant B as BrowserFixture
  participant R as Reporting Layer

  C->>UI: BeforeAll
  UI->>B: initializeBrowser()
  C->>UI: Before
  UI->>B: createScenarioSession()
  C->>C: Scenario steps execute
  C->>UI: After
  UI->>R: capture artifacts and update scenario state
  C->>UI: AfterAll
  UI->>R: generate execution summary and environment files

  C->>API: BeforeAll/Before
  API->>API: start local API server and reset state
  C->>API: Scenario steps execute
  C->>API: After/AfterAll
  API->>R: generate API execution summary and reports
```

## BeforeAll

- `test/UI/hooks/hooks.ts` starts the browser once for the UI run.
- `test/API/hooks/hooks.ts` starts the local API mock server once for the API run.
- Global timing and reporting state are initialized here.

## Before

- A fresh browser context and page are created for each UI scenario.
- A fresh API fixture and scenario-local request state are created for each API scenario.
- Scenario metadata is attached to Allure and logging is started.

## Scenario

- UI steps call page objects and action classes through fixtures.
- API steps call the API fixture, which wraps request execution, last-response tracking, and assertions.
- Assertions, logs, and attachments are captured close to the scenario that created them.

## After

- Scenario success or failure is recorded.
- Failure artifacts are collected only when needed.
- Browser contexts are closed and API scenario state is reset.

## AfterAll

- Execution summaries are written.
- Environment metadata is written.
- Browser and server resources are cleaned up.
- Final reporting is emitted for the local run and for CI artifact publishing.

## Playwright Lifecycle

- Browser: launched once per run by `BrowserFixture` and `BrowserFactory`.
- Context: created per scenario to keep tests isolated.
- Page: created per scenario to avoid cross-scenario leakage.
- Artifacts: screenshots, traces, and videos are attached from the reporting layer.

## Browser Lifecycle

1. Configuration is read from `ConfigReader`.
2. Browser type is selected from `BROWSER`.
3. One browser instance is launched for the run.
4. A new context and page are created for every scenario.
5. The context is disposed after the scenario finishes.

## Context Lifecycle

- Contexts are isolated per scenario.
- Video recording is attached to the scenario context when enabled.
- Context cleanup is handled by the browser fixture, not by individual steps.

## Page Lifecycle

- Pages are created from the current context only.
- Page timeout is aligned to the configured framework timeout.
- Page access should flow through page objects, action classes, or fixtures.

## Reporting Lifecycle

- `AttachmentManager` writes JSON, text, HTML, CSV, screenshot, trace, and video attachments.
- `FailureReporter` captures failure evidence on demand.
- `ExecutionReporter` writes execution summary and environment files at the end of the run.

## Logging Lifecycle

- `LoggerManager` provides structured scenario and execution logging.
- `ExecutionLogger` records execution start and end markers.
- Performance logging is recorded by the base page, base action, and framework services.

## API Lifecycle

- API hooks start a local mock server on `http://localhost:3001`.
- API steps reuse `fixtures/apiFixture.ts` for request execution and response assertions.
- API scenario counts are accumulated in hooks and written to the execution summary.
- API reporting uses the same attachment and summary model as the UI layer.
