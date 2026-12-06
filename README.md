# Playwright_TS_5x

Minimal Playwright TypeScript project (Playwright Test)

## Requirements
- Node.js LTS (16+ recommended)
- npm

## Setup
Install dev dependencies:

```bash
npm install
```

This project uses `@playwright/test` (declared in package.json as ^1.63.0).

## Running tests
- Run all tests:

```bash
npx playwright test
```

- Run only API smoke tests:

```bash
npx playwright test --grep="@api-smoke"
```

## Jenkins pipeline

The root `Jenkinsfile` runs Playwright tests in configurable parallel shards. Configure a Jenkins Pipeline job to use this repository's `Jenkinsfile` and ensure the agent can run Docker with Linux containers.

Install or configure these Jenkins plugins:

- Pipeline and Docker Pipeline
- Credentials Binding
- JUnit
- Allure Jenkins, with an Allure Commandline tool configured
- Email Extension

Add a Jenkins **Secret file** credential with the ID `.env file`. The pipeline copies it to `.env` for test configuration and removes it during post actions; do not commit environment secrets to the repository.

Use **Build with Parameters** to select:

- `TEST_SUITE`: `UI` (`@regression`), `API`, `ALL`, or `CUSTOM`
- `CUSTOM_GREP`: Playwright grep pattern used for `CUSTOM` (defaults to `@regression`)
- `BROWSER`: `chromium`, `firefox`, or `webkit`
- `RUN_MODE`: `headless` or `headed` (headed mode runs with Xvfb)
- `SHARD_COUNT`: positive integer number of parallel shards (defaults to `2`)

The pipeline publishes JUnit and Allure reports, archives the HTML/test results, and emails the build requester and developers when Jenkins has recipient addresses for them.
Each shard also writes a Playwright blob report; the pipeline merges those blobs into one consolidated HTML report after the shard runs finish.

## Notes
- If TypeScript reports `Cannot find name 'process'`, install Node types and/or add a `tsconfig.json` with `types: ["node"]`.

```bash
npm install --save-dev @types/node
```

- The API client utilities are in `api/client/`. If you want strict types for request options, derive them from `APIRequestContext` method signatures (see code comments).

## Contact
If you want me to push this README to the remote, confirm and I'll commit & push it.
