# Contributing

This repository is maintained as an independent open-source portfolio project.

1. Create a feature branch from main.
2. Keep changes focused and backward compatible.
3. Run build and tests before opening a pull request.
4. Prefer descriptive commits and maintainable page/action abstractions.
5. Update documentation when behavior or execution flow changes.
6. Keep hook lifecycle centralized; do not introduce parallel setup or reporting flows in pages, actions, or step definitions.
7. Keep all committed test data non-secret and safe for public distribution.

## Quality checks

```bash
npm run build
npm run lint
npm test
```

## Review Expectations

- Keep new automation code aligned with the existing layered architecture.
- Prefer reuse over copy/paste when adding page objects, actions, fixtures, or utilities.
- Avoid changes that alter the runtime contract unless they are explicitly required and documented.
