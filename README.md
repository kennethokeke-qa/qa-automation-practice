# QA automation practice: Playwright + TypeScript

[![Quality pipeline](https://github.com/kennethokeke-qa/qa-automation-practice/actions/workflows/playwright.yml/badge.svg)](https://github.com/kennethokeke-qa/qa-automation-practice/actions/workflows/playwright.yml)

My practice suite for UI and API test automation. It tests two public practice targets:

- **[saucedemo.com](https://www.saucedemo.com):** a demo online shop built for testers (login, products, cart, checkout)
- **[jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com):** a fake REST API

Each test is a manual test case written as code: clear steps, one expected result per check.

## What it covers

| File | Tests |
| --- | --- |
| `tests/login.spec.ts` | Good login, locked-out user, wrong password |
| `tests/shopping.spec.ts` | Cart badge, price sorting, full checkout |
| `tests/api.spec.ts` | GET and POST against a REST API |

The most important tests are tagged `@smoke` for a quick "is anything badly broken?" check.

## How it's built

- **Page Objects** (`pages/`): each page's buttons and fields live in one class, so a UI change is fixed in one place.
- **`BASE_URL` setting:** the same tests can point at another copy of the site, such as staging, without code changes.
- **Evidence on failure:** screenshots and video for failed tests, a trace on retry.
- **Docker:** the `Dockerfile` packs the tests and browser into a container that runs the same everywhere.
- **GitHub Actions pipeline** (`.github/workflows/playwright.yml`):
  1. **Smoke:** runs the `@smoke` tests first. If they fail, nothing else runs.
  2. **Full:** the whole suite, with the HTML report saved as a download.
  3. **Docker:** the smoke tests again, inside the container.

  It runs on every push and pull request, and every night at 06:00 UTC.

## Run it

You need Node.js (the pipeline uses version 24).

```bash
npm ci
npx playwright install chromium
npm test
```

| Command | What it does |
| --- | --- |
| `npm test` | Runs every test |
| `npm run test:smoke` | Runs only the `@smoke` tests |
| `npm run test:ui` | Opens Playwright's visual runner to step through each test |
| `npm run report` | Opens the last HTML report |
| `BASE_URL=https://other-site.example npm test` | Runs the same tests against another copy of the site |
| `npm run docker:build` then `npm run docker:test` | Builds and runs the tests in Docker |

## Progress

I'm adding tests as I learn: negative checkout cases, more Page Objects, more API checks and a cross-browser run. The commit history shows what was added and when.

The starter version of this project was set up with an AI coding assistant (Claude Code). Tests added after the first commits are my own work.

*Note: `secret_sauce` in the code is the public demo password that saucedemo.com publishes for testers. It is not a real credential.*
