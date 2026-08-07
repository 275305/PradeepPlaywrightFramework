# Best Practices

This document captures the framework conventions used in the repository.

## Playwright Best Practices

- Prefer scenario-scoped contexts and pages.
- Keep locators inside page objects.
- Use explicit waits and action helpers instead of arbitrary sleeps.
- Capture traces, screenshots, and videos only through the reporting layer.
- Keep browser selection configuration-driven.

## Cucumber Best Practices

- Write scenarios around business behavior.
- Keep step text clear, stable, and reusable.
- Use tags for execution slices such as smoke, regression, or API.
- Avoid putting low-level implementation detail into Gherkin.
- Keep hooks small and lifecycle-focused.

## TypeScript Best Practices

- Use explicit types for public methods and shared contracts.
- Keep helper functions small and composable.
- Avoid unbounded `any` usage.
- Prefer constructor injection for shared runtime dependencies.
- Keep framework code strict-mode friendly.

## Automation Best Practices

- Keep test data external and deterministic.
- Do not share scenario state unless the design explicitly requires it.
- Make reporting part of the framework, not part of the step definition.
- Use one source of truth for browser, timeout, and environment configuration.
- Prefer reusable helpers over copy-pasted scenario code.

## Framework Conventions

- Hooks own lifecycle.
- Fixtures own composition.
- Pages own locators and page-level interactions.
- Actions own reusable workflows.
- Managers own orchestration for logging and reporting.
- Utilities own generic helper behavior.

## Code Review Checklist

- Does the change preserve backward compatibility?
- Does it avoid duplicating hook or reporting behavior?
- Is the new code placed in the correct layer?
- Are artifacts and logs still generated consistently?
- Are commands and docs still aligned with `package.json`?
- Does the change keep UI and API responsibilities separated?
