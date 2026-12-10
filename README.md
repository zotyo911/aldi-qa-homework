# ALDI – QA Automation Engineer Technical Assignment

**Author:** Zoltán Soós

## Project Overview

This repository contains the implementation of the QA Automation Engineer technical assignment, covering manual testing, UI test automation, REST API testing, containerized test execution, Selenium automation and continuous integration.

The project focuses on maintainability, test independence, reproducibility, meaningful assertions and transparent test reporting.

## Assignment Deliverables

| Assignment | Technology | Documentation |
|---|---|---|
| Task 1 – Manual Testing | Excel | [Manual Testing](manual-testing/README.md) |
| Task 2 – UI Automation | Playwright, TypeScript | [UI Tests](playwright/tests/ui/README.md) |
| Task 3 – REST API Automation | Playwright, TypeScript | [API Tests](playwright/tests/api/README.md) |
| Bonus – Docker | Docker | [Playwright Framework and Docker](playwright/README.md) |
| Bonus – Selenium | Selenium, Java, JUnit | [Selenium Tests](selenium/README.md) |
| Bonus – CI/CD | GitHub Actions | [CI Workflow](.github/workflows/ci.yml) |

## Repository Structure

```text
aldi-qa-homework/
├── .github/workflows/
├── manual-testing/
│   └── evidence/
├── playwright/
│   ├── pages/
│   ├── test-data/
│   └── tests/
│       ├── ui/
│       └── api/
└── selenium/
    └── src/test/java/
```

## Test Coverage

| Test suite | Number of test cases |
|---|---:|
| Manual testing | 3 |
| Playwright UI | 8 |
| Playwright REST API | 4 |
| Selenium JUnit | 1 |
| Total | 16 |

## Execution Results

All 13 automated tests passed during earlier local executions. All 12 Playwright tests also passed during local Docker execution.

The following table summarizes selected execution results:

| Execution | Passed | Flaky | Failed |
|---|---:|---:|---:|
| Playwright – Local execution | 12 | 0 | 0 |
| Playwright – Local Docker | 12 | 0 | 0 |
| Playwright – Initial CI run | 9 | 2 | 1 |
| Playwright – Second CI run | 11 | 0 | 1 |
| Playwright – Third CI run | 11 | 0 | 1 |
| Playwright – Subsequent CI run | 11 | 0 | 1 |
| Playwright – Local Docker (account locked) | 10 | 0 | 2 |
| Selenium – Local execution (initial) | 1 | 0 | 0 |
| Selenium – Latest verified CI run | 1 | 0 | 0 |
| Playwright – Final local Docker regression (2026-12-10) | 12 | 0 | 0 |

Execution results may vary due to the availability and current state of the public demo environments.

All 12 Playwright tests have successfully passed locally when the demo account was available and the application was operating normally.

## Continuous Integration

GitHub Actions executes two independent jobs:

- Playwright UI and REST API tests inside a Docker container.
- Selenium JUnit tests using Java and Maven.

The workflow supports automatic execution on pushes and pull requests targeting the main branch, as well as manual execution.

Test reports are uploaded as workflow artifacts, including when tests fail.

[GitHub Actions execution history](https://github.com/zotyo911/aldi-qa-homework/actions)

## Known Limitations

### Human Verification in CI

The public Toolshop demo application may display human verification challenges when accessed from GitHub-hosted CI runners.

The positive login test (TC01) has consistently failed during the observed CI executions. Human verification challenges were confirmed during failure analysis of earlier CI runs.

Two intermittent page-loading failures were also observed during the initial CI execution. Both tests passed on retry.

### Shared Demo Account Availability

The Toolshop application provides a publicly accessible, shared demo account.

During subsequent local execution, the demo account was found to be locked due to too many failed login attempts.

This condition may affect the following test cases:

- TC01 – Successful login with valid credentials.
- TC02 – Login with an invalid password.

When the account is locked, the application may return a different response from the expected authentication behavior.

Since the application is a shared public demo environment, account availability and application state cannot be fully controlled by the test automation framework.

Successful local and Docker executions have been demonstrated when the demo account was available.

### Windows Smart App Control

During the final local Selenium regression execution, Windows Smart App Control blocked the Chrome for Testing binary downloaded by Selenium Manager.

The same Selenium test passed in GitHub Actions on Ubuntu without source code modifications.

Further technical details are available in the [Selenium documentation](selenium/README.md).

### Recommendations

For reliable and repeatable automated test execution in a production-grade automation framework, the following are recommended:

- A dedicated and controlled test environment.
- Dedicated test accounts with predictable account states.
- Controlled test data and account reset mechanisms.
- An approved browser installation.
- Coordination with application security teams regarding automated test execution.

Security mechanisms have not been bypassed, and test failures remain visible in the execution reports.

## Future Improvements

- Dedicated test environments with predictable test data.
- Secure credential management for non-public test accounts.
- Additional risk-based UI and API test coverage.
- Improved environment diagnostics and test result monitoring.

Detailed execution instructions and implementation decisions are available in the individual README files.