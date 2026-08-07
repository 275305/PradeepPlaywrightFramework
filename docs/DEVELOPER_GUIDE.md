# Developer Guide

Use this guide when extending the framework.

## Adding a New Feature

1. Add or update the feature file under `test/UI/features` or `test/API/features`.
2. Add step definitions under the matching `test/.../steps` folder.
3. Reuse existing fixtures, actions, and pages instead of adding direct browser logic to steps.
4. Add or update test data in `test-data`, `test/API/payloads`, or `test/API/schema` if needed.
5. Run `npm test` and the relevant targeted command such as `npm run smoke` or `npm run regression`.

## Adding a New Page

1. Create the page object in `pages/`.
2. Extend `support/basePage.ts` for shared Playwright behavior.
3. Add any required factory method in `support/pageFactory.ts`.
4. Keep locators private and expose reusable page methods.

## Adding a New Action

1. Create the action class in `actions/`.
2. Extend `support/baseAction.ts` for retries, logging, and artifact handling.
3. Add a factory method in `support/actionFactory.ts`.
4. Use action classes for reusable business flows, not raw locator operations.

## Adding a New API Flow

1. Add request or payload data under `test/API/payloads` or `test/API/schema`.
2. Extend `fixtures/apiFixture.ts` if you need a reusable helper.
3. Add or update step definitions in `test/API/steps`.
4. Update the mock server in `test/API/hooks/hooks.ts` only when the runtime contract needs a new deterministic endpoint.

## Adding a New Environment

1. Add the environment key to `config/environmentConfig.ts`.
2. Set environment-specific values in `.env` or your pipeline variables.
3. Confirm `ConfigReader` resolves the new environment as expected.
4. Update setup or README guidance if the new environment changes execution expectations.

## Adding a New Report

1. Prefer adding behavior to `src/framework/reporting` instead of writing attachments inline in tests.
2. Reuse `AttachmentManager` for content conversion and `AllureManager` for safe attachment calls.
3. Keep report naming consistent with existing scenario and artifact naming conventions.

## Adding Test Data

1. Store only non-secret sample credentials in `test-data`.
2. Store API payloads in `test/API/payloads`.
3. Store API schemas in `test/API/schema`.
4. Keep values environment-safe and deterministic where possible.

## Adding a New Utility

1. Add the helper to `UtilityLibrary/`.
2. Keep utilities stateless unless there is a clear reason otherwise.
3. Avoid duplicating logic already present in the framework services.

## Coding Standards

- Keep classes focused on one responsibility.
- Pass dependencies through constructors rather than reading globals inside business code.
- Keep hook logic centralized and explicit.
- Prefer descriptive method names over generic helpers.
- Preserve backward compatibility when extending the framework.

## Naming Conventions

- Use PascalCase for classes, pages, actions, fixtures, and managers.
- Use camelCase for methods and variables.
- Use clear feature names that read like requirements.
- Use artifact names that describe the scenario and evidence type.

## Recommended Validation

```bash
npm run build
npm run lint
npm test
```
