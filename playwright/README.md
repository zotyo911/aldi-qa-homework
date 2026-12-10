# Playwright Test Automation Framework

## Overview

This framework provides a shared implementation for UI end-to-end testing and REST API testing using Playwright and TypeScript.

## Framework Structure

```text
playwright/
├── pages/
├── test-data/
├── tests/
│   ├── ui/
│   └── api/
├── playwright.config.ts
├── package.json
├── package-lock.json
├── Dockerfile
├── .dockerignore
└── .gitignore
```

## Test Suites

- [Task 2 – UI Automation](tests/ui/README.md)
- [Task 3 – REST API Automation](tests/api/README.md)

## Prerequisites

For local execution:

- Node.js 20 or later (supported LTS version recommended)
- npm
- Git
- Chromium installed through Playwright for UI execution

For containerized execution:

- Docker with a running Docker engine

## Installation

From the repository root:

```bash
cd playwright
npm ci
npx playwright install chromium
```

On Linux, additional browser system dependencies may be required:

```bash
npx playwright install --with-deps chromium
```

## Test Execution

Execute all Playwright tests:

```bash
npx playwright test
```

Execute UI tests only:

```bash
npx playwright test --project=ui-chromium
```

Execute API tests only:

```bash
npx playwright test --project=api
```

Execute UI tests with a visible browser:

```bash
npx playwright test --project=ui-chromium --headed
```

## Configuration

The framework defines separate Playwright projects for UI and API testing.

| Environment Variable | Default Value |
|---|---|
| UI_BASE_URL | https://practicesoftwaretesting.com |
| API_BASE_URL | https://api.apimocker.com |

The configuration supports environment-specific base URLs, parallel execution, CI-specific retries, test timeouts and assertion timeouts.

## Reporting and Diagnostics

The framework uses the list reporter and HTML reporter.

Diagnostic artifacts include:

- Screenshots for failed UI tests.
- Videos retained on failure.
- Playwright traces retained on failure.

Open the HTML report:

```bash
npx playwright show-report
```

Open an individual trace:

```bash
npx playwright show-trace path/to/trace.zip
```

# Bonus Task – Docker

## Purpose

Docker provides a reproducible test execution environment by packaging the test implementation, dependencies and browser runtime into a container image.

Benefits include:

- Consistent execution environments.
- Reduced dependency on local machine configuration.
- Easier integration with CI pipelines.
- Isolation from the host operating system.

## Docker Implementation

The Dockerfile uses the official Microsoft Playwright image:

```dockerfile
FROM mcr.microsoft.com/playwright:v1.65.2-noble
```

The image provides the browser binaries and required system dependencies.

Project dependencies are installed using npm ci and the committed package lock file.

The container executes the Playwright test suite with two workers by default.

## Build the Docker Image

Run the following command from the playwright directory:

```bash
docker build -t aldi-qa-playwright:1.0 .
```

## Execute Tests in Docker

```bash
docker run --name aldi-playwright-tests --init --ipc=host aldi-qa-playwright:1.0
```

The container runs both UI and API test projects.

The container exit code reflects the test execution result.

## Retrieve the HTML Report

After execution:

```bash
docker cp aldi-playwright-tests:/app/playwright-report ./playwright-report-docker
```

Open the extracted report (requires Node.js and npm on the host machine):

```bash
npx playwright show-report playwright-report-docker
```

Remove the container after collecting the report:

```bash
docker rm aldi-playwright-tests
```

## Continuous Integration

GitHub Actions builds the Docker image, executes the tests and collects the HTML report.

The report is uploaded as a workflow artifact, including when test execution fails.

## Known Limitations

Containerization ensures a consistent test runtime but does not guarantee the availability or stability of external applications.

The following limitations have been observed during test execution:

- Human verification challenges when accessing the public Toolshop demo application from GitHub-hosted CI runners.
- Shared demo account lockout due to multiple failed login attempts.
- Intermittent page-loading issues in the public demo environment.

All 12 Playwright tests have successfully passed during earlier local and Docker executions when the demo account was available and the application was operating normally.

A dedicated test environment with controlled test data and dedicated test accounts is recommended for reliable and repeatable automated execution.

Detailed execution results and failure analysis are available in the [Project Overview](../README.md).

[Project Overview](../README.md)