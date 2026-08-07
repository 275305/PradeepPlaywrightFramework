# Architecture Overview

PradeepGlobalPlaywrightFramework is an independent learning, demonstration, and portfolio project.

This framework is built as a layered automation system: Cucumber owns scenario structure, hooks own lifecycle, fixtures own composition, pages and actions own browser intent, and the framework services own logging, reporting, assertions, and API utilities.

## Overall Architecture

```mermaid
flowchart TB
	FeatureFiles[Feature files]
	StepDefs[Step definitions]
	Hooks[UI/API hooks]
	BrowserFixture[Browser fixture]
	ApiFixture[API fixture]
	PageLayer[Pages]
	ActionLayer[Actions]
	FrameworkServices[Framework services]
	Utilities[UtilityLibrary]
	Reports[Reports and artifacts]
	CI[CI/CD pipelines]
	Config[ConfigReader / environmentConfig]

	FeatureFiles --> StepDefs --> Hooks
	Hooks --> BrowserFixture
	Hooks --> ApiFixture
	BrowserFixture --> PageLayer
	BrowserFixture --> ActionLayer
	ApiFixture --> FrameworkServices
	PageLayer --> FrameworkServices
	ActionLayer --> FrameworkServices
	FrameworkServices --> Reports
	Utilities --> FrameworkServices
	Config --> Hooks
	Config --> BrowserFixture
	Config --> ApiFixture
	CI --> FeatureFiles
	CI --> Reports
```

## Framework Layers

- Test layer: feature files and step definitions under [test](../test).
- UI layer: page objects under [pages](../pages) and business action classes under [actions](../actions).
- API layer: reusable API helpers, request/response models, validators, and authentication helpers under [src/framework/api](../src/framework/api).
- Fixture layer: browser, page, action, and API wiring under [fixtures](../fixtures) and [support](../support).
- Utility layer: shared helpers under [UtilityLibrary](../UtilityLibrary).
- Reporting layer: Allure, attachments, environment capture, failure capture, traces, videos, and execution summaries under [src/framework/reporting](../src/framework/reporting).
- Logging layer: structured execution and browser/API logging under [src/framework/logging](../src/framework/logging).
- CI/CD layer: pipeline definitions under [azure-pipelines](../azure-pipelines), [jenkins](../jenkins), and [/.github/workflows](../.github/workflows).

## Execution Flow

1. Cucumber loads feature files from `test/UI/features` and `test/API/features`.
2. The configured hooks start the browser or API server once per run.
3. Scenario-level fixtures create isolated contexts, pages, and API state.
4. Step definitions call pages, actions, and API helpers instead of driving the framework directly.
5. Reporting services collect screenshots, traces, videos, JSON, HTML, and execution summaries.
6. Pipelines publish the same artifact set that local runs generate.

## Page Layer

- Page objects live in [pages](../pages) and extend [support/basePage.ts](../support/basePage.ts).
- The page layer should describe locators, state checks, and low-level UI interactions.
- Page classes should not own lifecycle, artifact handling, or CI behavior.

## Action Layer

- Action classes live in [actions](../actions) and extend [support/baseAction.ts](../support/baseAction.ts).
- The action layer groups business flows and higher-level interactions.
- Actions remain reusable across feature files and should not duplicate page internals.

## Factory Layer

- [support/pageFactory.ts](../support/pageFactory.ts) creates page objects.
- [support/actionFactory.ts](../support/actionFactory.ts) creates action objects.
- [support/browserFactory.ts](../support/browserFactory.ts) centralizes browser launch and context/page creation.
- Factories keep object creation consistent and prevent direct wiring in step files.

## Fixtures

- [fixtures/browserFixture.ts](../fixtures/browserFixture.ts) owns browser/session lifecycle.
- [fixtures/pageFixture.ts](../fixtures/pageFixture.ts) wires UI helpers for each scenario.
- [fixtures/apiFixture.ts](../fixtures/apiFixture.ts) exposes the API execution wrapper and assertion helpers.

## Hooks

- UI hooks in [test/UI/hooks/hooks.ts](../test/UI/hooks/hooks.ts) orchestrate `BeforeAll`, `Before`, `After`, and `AfterAll`.
- API hooks in [test/API/hooks/hooks.ts](../test/API/hooks/hooks.ts) start the local mock server and manage API scenario state.
- Hooks are the only place where scenario lifecycle, artifact orchestration, and summary generation should be coordinated.

## Utilities

- [UtilityLibrary](../UtilityLibrary) contains shared helpers such as file, JSON, time, wait, retry, random-data, and screenshot utilities.
- Utilities should stay stateless and composable.
- When functionality becomes cross-cutting, it should move into a utility or framework service instead of being duplicated in tests.

## Reporting

- [src/framework/reporting/AllureManager.ts](../src/framework/reporting/AllureManager.ts) is the safe abstraction over Allure runtime APIs.
- [src/framework/reporting/AttachmentManager.ts](../src/framework/reporting/AttachmentManager.ts) owns attachment formats and file-backed evidence.
- [src/framework/reporting/FailureReporter.ts](../src/framework/reporting/FailureReporter.ts), [TraceReporter.ts](../src/framework/reporting/TraceReporter.ts), and [VideoReporter.ts](../src/framework/reporting/VideoReporter.ts) collect failure artifacts.
- [src/framework/reporting/ExecutionReporter.ts](../src/framework/reporting/ExecutionReporter.ts) and [ReportManager.ts](../src/framework/reporting/ReportManager.ts) generate execution summaries and environment metadata.

## API Layer

- API helpers live under [src/framework/api](../src/framework/api).
- [fixtures/apiFixture.ts](../fixtures/apiFixture.ts) provides a scenario-friendly API wrapper with request execution and response assertions.
- [test/API/hooks/hooks.ts](../test/API/hooks/hooks.ts) starts the local mock server at `http://localhost:3001` and resets scenario state.
- [test/API/schema](../test/API/schema), [test/API/payloads](../test/API/payloads), and [test/API/models](../test/API/models) hold test data, schemas, and models.

## Configuration Layer

- [config/configReader.ts](../config/configReader.ts) is the single runtime configuration entry point.
- [config/environmentConfig.ts](../config/environmentConfig.ts) resolves environment-specific defaults.
- `playwright.config.ts` and `cucumber.config.ts` consume the same config source so browser, timeout, parallelism, and tags stay aligned.

## CI/CD Layer

- [azure-pipelines.yml](../azure-pipelines.yml), [azure-pipelines-smoke.yml](../azure-pipelines-smoke.yml), and [azure-pipelines-regression.yml](../azure-pipelines-regression.yml) define Azure execution flows.
- [jenkins/Jenkinsfile](../jenkins/Jenkinsfile) and [jenkins/pipeline.groovy](../jenkins/pipeline.groovy) define Jenkins execution flows.
- [/.github/workflows/playwright.yml](../.github/workflows/playwright.yml), [/.github/workflows/smoke.yml](../.github/workflows/smoke.yml), and [/.github/workflows/regression.yml](../.github/workflows/regression.yml) define GitHub Actions execution flows.

## How Everything Connects

The framework is intentionally directional:

- Configuration feeds fixtures, hooks, Playwright, and Cucumber.
- Hooks feed fixtures and reporting.
- Fixtures feed pages, actions, and API helpers.
- Pages and actions feed assertions and reporting, not lifecycle.
- CI/CD feeds the same commands and artifacts as local runs.

That separation keeps the framework backward compatible while still making it easier to extend.
