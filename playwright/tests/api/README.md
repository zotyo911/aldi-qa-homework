# Task 3 – REST API Test Automation

## Objective

Demonstrate automated REST API testing using Playwright and TypeScript by implementing Create, Read, Update and Delete operations for a task management resource.

## API Under Test

- Base URL: https://api.apimocker.com
- Resource: /todos

The assignment describes a generic task management API using the /tasks resource.

As no specific API implementation was provided, a public demonstration API was selected. Its /todos resource provides the corresponding task management functionality.

## Technologies

- Playwright APIRequestContext
- TypeScript
- JSON-based test data
- Node.js Crypto module

## Test Coverage

| ID | Operation | HTTP Method | Expected Status |
|---|---|---|---|
| TC01 | Create task | POST /todos | 201 Created |
| TC02 | Retrieve task | GET /todos/{id} | 200 OK |
| TC03 | Update task | PUT /todos/{id} | 200 OK |
| TC04 | Delete task | DELETE /todos/{id} | 204 No Content |

## Implementation

- [TaskTests.spec.ts](TaskTests.spec.ts)
- [Task Test Data](../../test-data/tasks.json)

## Verification Strategy

### Create Task

- Verify the HTTP 201 response.
- Verify that a numeric resource ID is returned.
- Validate the response body against the submitted payload.
- Retrieve the created resource to verify its availability and data.

### Retrieve Task

- Create an independent test resource.
- Verify the HTTP 200 response.
- Validate the resource ID and returned field values.

### Update Task

- Create an independent test resource.
- Update the resource using a PUT request.
- Verify the HTTP 200 response and updated field values.
- Retrieve the resource again to verify that the changes were applied.

### Delete Task

- Create an independent test resource.
- Verify the HTTP 204 response and empty response body.
- Attempt to retrieve the deleted resource.
- Verify the HTTP 404 response and expected error details.

## Test Data Management

Test payloads are maintained in a separate JSON file.

Unique task titles are generated using randomUUID() to reduce the risk of test data collisions.

Each test creates its own resource rather than relying on data created by another test.

## Test Data Cleanup

An afterEach hook attempts to delete resources created during test execution when their IDs are available.

HTTP 204 and HTTP 404 responses are accepted during cleanup.

The deletion scenario clears its tracked resource ID after successful verification to avoid unnecessary cleanup requests.

## Execution

Run the following commands from the playwright directory:

```bash
npm ci
npx playwright test --project=api
```

Browser installation is not required for API-only execution.

To open the HTML report:

```bash
npx playwright show-report
```

## Configuration

The API base URL can be overridden using the API_BASE_URL environment variable.

Example using PowerShell:

```powershell
$env:API_BASE_URL = "https://api.apimocker.com"
npx playwright test --project=api
Remove-Item Env:API_BASE_URL
```

## Limitations and Future Improvements

The implementation demonstrates positive CRUD scenarios against a public demonstration API.

Further coverage could include authentication, authorization, invalid payloads, boundary values, schema validation and additional negative scenarios, depending on the API requirements.

A controlled API environment would provide greater control over test data and service availability.

[Back to Playwright Framework](../../README.md) | [Project Overview](../../../README.md)