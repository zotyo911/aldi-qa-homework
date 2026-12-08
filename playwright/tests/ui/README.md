# Task 2 – Playwright UI Test Automation

## Objective

Implement automated end-to-end tests for the login functionality of an Angular-based web application using Playwright and TypeScript.

The original positive and negative login scenarios have been extended with additional input validation and authentication scenarios.

## Application Under Test

- Application: Practice Software Testing – Toolshop
- URL: https://practicesoftwaretesting.com
- Login page: /auth/login
- Browser: Chromium

A public demonstration application was selected to provide an executable test implementation without requiring access to an internal application.

## Technologies

- Playwright
- TypeScript
- Node.js
- Page Object Model
- JSON-based test data

## Test Coverage

| ID | Test Scenario |
|---|---|
| TC01 | Successful login with valid credentials |
| TC02 | Login with an invalid password |
| TC03 | Login with a malformed email address |
| TC04 | Login with missing email and password |
| TC05 | Login with a valid email and an empty password |
| TC06 | Login with a missing email and a valid password |
| TC07 | Login with an invalid email and a valid password |
| TC08 | Login with an invalid email and an invalid password |

## Implementation

- [LoginTests.spec.ts](login/LoginTests.spec.ts)
- [BasePage.ts](../../pages/BasePage.ts)
- [LoginPage.ts](../../pages/LoginPage.ts)
- [Login Test Data](../../test-data/login.json)

## Design Decisions

### Page Object Model

Page-specific locators and user interactions are encapsulated in page objects.

The BasePage class provides shared navigation functionality, while LoginPage contains login-specific elements and actions.

Assertions remain in the test specification to keep test expectations separate from page interactions.

### Test Independence

Each test starts with its own browser page and navigates to the login page independently.

Tests do not depend on the execution order or the result of another test.

### Assertions

The positive login scenario verifies:

- Navigation to the account page.
- Visibility of the account page heading.
- Identity of the authenticated user.

Negative scenarios verify the relevant validation or authentication error messages and confirm that the user remains on the login page.

### Test Data

Test credentials are stored separately from the test implementation in a JSON file.

The valid credentials belong to a publicly available demonstration account.

Real credentials should be managed through environment variables, CI secrets or an approved secret management solution.

## Execution

Run the following commands from the playwright directory:

```bash
npm ci
npx playwright install chromium
npx playwright test --project=ui-chromium
```

To execute tests in headed mode:

```bash
npx playwright test --project=ui-chromium --headed
```

To execute the positive login test only:

```bash
npx playwright test --project=ui-chromium --grep "TC01"
```

To open the HTML report:

```bash
npx playwright show-report
```

## Known Limitations

The public demonstration application may display human verification challenges when accessed from GitHub-hosted CI runners.

During the initial CI executions, TC01 failed because the expected account page content was replaced by a human verification challenge.

Intermittent page-loading issues were also observed in TC03 and TC05 during the first CI execution. Both tests passed on retry and during the second execution without test code changes.

The exact cause of the intermittent loading issues has not been confirmed.

Screenshots, videos and Playwright traces were used to investigate these failures.

The security verification mechanism has not been bypassed, and the original assertions remain unchanged.

A controlled test environment is recommended for stable CI execution.

[Back to Playwright Framework](../../README.md) | [Project Overview](../../../README.md)