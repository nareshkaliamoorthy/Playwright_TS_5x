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

The root `Jenkinsfile` builds the repository's `dockerfile` and runs Playwright tests in configurable parallel shards inside Linux containers. Configure a Pipeline job to use this repository's `Jenkinsfile`; the Jenkins agent needs Docker CLI access to a running Docker Desktop/Linux-container daemon, plus Windows `bat` support. Node.js/npm are installed in the image during `docker build`. Tests and report merging write into `/tmp` inside their containers; Jenkins copies the completed reports into the workspace after each container exits, avoiding write/delete permission issues on Windows bind mounts.

Install or configure these Jenkins plugins:

- Pipeline
- JUnit
- Allure Jenkins, with an Allure Commandline tool configured
- Email Extension

The pipeline does not require a `.env` file or Jenkins file credential. It gets its runtime settings from the build parameters and passes them to Playwright: suite and grep pattern, browser, run mode, and shard count. If tests later need secrets, add them as Jenkins credentials and bind only those specific values in the test stage; do not commit secrets to the repository.

Use **Build with Parameters** to select:

- `TEST_SUITE`: `UI` (`@regression`), `API`, `ALL`, or `CUSTOM`
- `CUSTOM_GREP`: Playwright grep pattern used for `CUSTOM` (defaults to `@regression`)
- `BROWSER`: `chromium`, `firefox`, or `webkit`
- `RUN_MODE`: `headless` or `headed`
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
