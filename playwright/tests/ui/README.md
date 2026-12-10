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

Each test starts with its own isolated browser context and navigates to the login page independently.

Tests are designed to run independently without an explicit execution order.

However, TC01 and TC02 use the same publicly available demo account. Therefore, the shared server-side account state may affect their execution.

In a controlled test environment, dedicated test accounts and account reset mechanisms would provide better test data isolation.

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

### Human Verification in CI

The public Toolshop demonstration application may display human verification challenges when accessed from GitHub-hosted CI runners.

TC01 has consistently failed during the observed CI executions. Human verification challenges were confirmed during the investigation of earlier failures.

The security verification mechanism has not been bypassed, and the original test assertions have been retained.

### Shared Demo Account Availability

The application provides a publicly accessible, shared demonstration account.

During subsequent local execution, the demo account was found to be locked due to too many failed login attempts.

This condition may affect the following test cases:

- TC01 – Successful login with valid credentials.
- TC02 – Login with an invalid password.

When the account is locked, the application may return a different authentication response from the expected behavior.

The account state cannot be fully controlled by the test automation framework because the account is shared among users of the public demonstration environment.

All eight UI tests have successfully passed during earlier local and Docker executions when the demo account was available and the application was operating normally.

### Intermittent Page-Loading Issues

Intermittent page-loading issues were observed in TC03 and TC05 during the first CI execution.

Both tests passed on retry and during subsequent CI executions.

The exact cause of these intermittent loading issues has not been confirmed.

### Failure Analysis

Screenshots, videos, Playwright traces and manual verification were used to investigate the observed failures.

### Recommendations

For reliable and repeatable automated test execution, the following are recommended:

- A dedicated and controlled test environment.
- Dedicated test accounts.
- Predictable account states and account reset mechanisms.
- A security configuration that explicitly supports authorized automated testing.

Detailed execution results are available in the [Project Overview](../../../README.md).

[Back to Playwright Framework](../../README.md) | [Project Overview](../../../README.md)