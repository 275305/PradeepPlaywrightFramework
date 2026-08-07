# Design Patterns

This framework uses a small set of explicit patterns to keep the codebase maintainable and interview-ready.

## Page Object Model

- Used in [pages](../pages) and [support/basePage.ts](../support/basePage.ts).
- Each page class owns locators and page-specific behavior.
- Step definitions should not duplicate raw locator logic.

## Factory Pattern

- Used in [support/pageFactory.ts](../support/pageFactory.ts) and [support/actionFactory.ts](../support/actionFactory.ts).
- Factory classes centralize object creation and keep the step layer lean.
- Browser creation is also centralized through [support/browserFactory.ts](../support/browserFactory.ts).

## Builder Pattern

- Used most clearly in the API layer through request construction and payload helpers.
- [src/framework/api/RequestBuilder.ts](../src/framework/api/RequestBuilder.ts) supports structured request assembly.
- `fixtures/apiFixture.ts` also builds requests before execution.

## Singleton

- `ConfigReader.config` acts like a shared configuration singleton for the runtime.
- Reporting and logging managers expose static entry points so the run uses one consistent service contract.
- The framework avoids ad hoc global state outside these controlled access points.

## Dependency Injection

- Pages and actions receive a Playwright `Page` instance through constructors.
- Fixtures receive the composed browser/page/API context and expose it to steps.
- This keeps business logic testable and makes parallel execution safer.

## Strategy Pattern

- Browser selection in [support/browserFactory.ts](../support/browserFactory.ts) is strategy-like: Chromium, Firefox, WebKit, Chrome, and Edge are selected by configuration.
- Reporting behavior also changes by runtime flags such as video and trace enablement.

## Composition

- Base classes provide shared behavior, while specific page/action classes add domain intent.
- Fixtures compose pages, actions, and API helpers into scenario-ready objects.
- The test layer composes small behaviors into full workflows.

## Utility Pattern

- [UtilityLibrary](../UtilityLibrary) provides reusable helpers for data, files, waits, retries, random values, and logging.
- Utilities are intentionally stateless so they can be reused anywhere without lifecycle coupling.

## Manager Pattern

- Reporting and logging are manager-driven through classes such as `ReportManager`, `ExecutionReporter`, `AttachmentManager`, `LoggerManager`, and `PerformanceLogger`.
- Manager classes own orchestration rather than page interaction.

## Repository Pattern

- There is no formal domain repository abstraction in the application code.
- The closest equivalent is the structured test data repository in `test/API/schema`, `test/API/payloads`, `test-data`, and `UtilityLibrary/testDataManager.ts`.
- That structure keeps reusable data separated from test logic.

## Why These Patterns Matter

- They keep hooks centralized and prevent lifecycle duplication.
- They separate business intent from technical plumbing.
- They make the framework easier to extend, review, and explain in interviews.
