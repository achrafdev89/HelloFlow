# Contributing to HelloFlow

HelloFlow is an independent warehouse-management portfolio project. Contributions that improve usability, accessibility, correctness, tests, or documentation are welcome.

## Get started

1. Fork the repository and clone your fork.
2. Use Node.js 22 or newer; run `npm install`.
3. Run `npm run dev` to start the browser-based demo. Use fictional inventory and employee data only.
4. Create a focused branch such as `fix/inventory-filter`.

## Before opening a pull request

- Run `npm test` and `npm run build`.
- For UI changes, install Chromium with `npx playwright install chromium` and run `npm run test:e2e`.
- Test the affected warehouse workflow, keyboard navigation, and a narrow viewport where appropriate.
- If your change requires PostgreSQL or authentication, follow the server setup in [README.md](README.md) and use an expendable local database.
- Keep secrets, real warehouse data, personal data, generated dependencies, and local environment files out of commits.

## Reporting an issue

Describe the workflow, expected result, actual result, reproduction steps, and browser or environment. Include a sanitized screenshot if useful. Please search existing issues first.

## Submitting a pull request

Explain what changed, why it matters, and how you verified it. Link any relevant issue and include before/after screenshots for visual changes. Keep changes focused and note any tests that could not be run. Do not include unrelated refactors.

Thanks for helping make HelloFlow better!
