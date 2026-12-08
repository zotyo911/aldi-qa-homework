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

All 13 automated tests passed during local execution. The 12 Playwright tests also passed during local Docker execution.

The following results were observed during the initial GitHub Actions executions:

| Execution | Passed | Flaky | Failed |
|---|---:|---:|---:|
| Playwright – Local Docker | 12 | 0 | 0 |
| Playwright – Initial CI run | 9 | 2 | 1 |
| Playwright – Second CI run | 11 | 0 | 1 |
| Playwright – Third CI run | 11 | 0 | 1 |
| Selenium – Initial CI run | 1 | 0 | 0 |

## Continuous Integration

GitHub Actions executes two independent jobs:

- Playwright UI and REST API tests inside a Docker container.
- Selenium JUnit tests using Java and Maven.

The workflow supports automatic execution on pushes and pull requests targeting the main branch, as well as manual execution.

Test reports are uploaded as workflow artifacts, including when tests fail.

[GitHub Actions execution history](https://github.com/zotyo911/aldi-qa-homework/actions)

## Known Limitations

The public Toolshop demo application may display human verification challenges when accessed from GitHub-hosted CI runners.

During all three CI executions, the successful login test was prevented from completing by this security verification mechanism. Two intermittent page-loading issues were also observed during the first execution but did not recur during the second execution.

The original assertions have been retained, and the security mechanism has not been bypassed.

A dedicated, controlled test environment is recommended for reliable continuous integration.

## Future Improvements

- Dedicated test environments with predictable test data.
- Secure credential management for non-public test accounts.
- Additional risk-based UI and API test coverage.
- Improved environment diagnostics and test result monitoring.

Detailed execution instructions and implementation decisions are available in the individual README files.