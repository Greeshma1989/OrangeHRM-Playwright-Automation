# OrangeHRM Playwright Automation

Playwright end-to-end tests for the OrangeHRM demo application, written in JavaScript and TypeScript.

## Requirements

- Node.js and npm

## Setup

From the project root, install dependencies and the Chromium browser:

```powershell
npm install
npx playwright install chromium
```

## Run tests

Run the complete Playwright test suite:

```powershell
npm test
```

Run the data-driven invalid-login scenarios only:

```powershell
npx playwright test tests/javascript/login-data-driven.spec.js
```

Run tests in Playwright's interactive UI:

```powershell
npm run test:ui
```

The configured base URL is `https://opensource-demo.orangehrmlive.com`. The browser is configured to run visibly by default.

## Reports and type checking

After a test run, open the HTML report with:

```powershell
npm run test:report
```

Check the TypeScript files without running tests:

```powershell
npm run typecheck
```
