# Bonus Task – Selenium and JUnit Automation

## Objective

Demonstrate Selenium WebDriver and JUnit test automation by implementing a task deletion scenario.

## Application Under Test

- Application: TodoMVC demonstration application
- URL: https://demo.playwright.dev/todomvc/

## Technologies

- Java 21
- Selenium WebDriver 4.27.0
- JUnit 5.11.4
- Apache Maven
- Google Chrome

## Implementation

- [DeleteTaskTest.java](src/test/java/DeleteTaskTest.java)
- [Maven Configuration](pom.xml)

## Test Scenario

**Test:** shouldDeleteExistingTask

### Arrange

- Open the TodoMVC application.
- Create a new task.
- Verify that the task is visible in the task list.

### Act

- Move the mouse pointer over the created task.
- Wait for the delete button to become clickable.
- Delete the task.

### Assert

- Verify that the deleted task is no longer present in the task list.

## Design Decisions

### Test Lifecycle

JUnit BeforeEach initializes the Chrome WebDriver and explicit wait configuration.

JUnit AfterEach closes the browser and releases WebDriver resources.

### Explicit Waits

WebDriverWait and ExpectedConditions are used to synchronize interactions with the application.

Fixed delays are avoided.

### Headless Execution

Chrome runs in headless mode with a defined browser window size, allowing execution without a graphical desktop environment.

### Test Independence

The test creates its own task before performing the deletion operation.

It does not depend on an existing task or another test case.

## Prerequisites

- Java Development Kit 21
- Apache Maven
- Google Chrome
- Network access to the demonstration application

## Execution

From the repository root:

```bash
cd selenium
mvn clean test
```

Maven resolves the required project dependencies and executes the JUnit test through the Maven Surefire plugin.

## Test Reports

Maven Surefire generates test reports in:

```text
target/surefire-reports/
```

The reports contain test execution results, including XML output suitable for CI integration.

## Continuous Integration

The Selenium test is executed in a dedicated GitHub Actions job using Ubuntu, Java 21 and Maven.

Test reports are uploaded as workflow artifacts.

The Selenium test passed during the initial local execution and subsequent GitHub Actions executions.

## Future Improvements

For a larger Selenium test suite, page objects, externalized test data, centralized browser configuration and reusable test fixtures could be introduced.

## Known Limitations

### Windows Smart App Control

During the final local regression test on Windows 11,
Smart App Control blocked the execution of the Chrome
for Testing binary downloaded by Selenium Manager.

This resulted in a `SessionNotCreatedException` before
the actual test execution could begin.

The root cause was confirmed by launching the browser
binary directly and examining the Windows Code Integrity
event logs (Event IDs 3077, 3033 and 3118).

The same Selenium test executed successfully in GitHub
Actions on Ubuntu without any source code modifications.

Windows security settings were intentionally left unchanged.

If this issue occurs during local execution, using an
approved Chrome installation or running the test in
GitHub Actions is recommended.

[Project Overview](../README.md)