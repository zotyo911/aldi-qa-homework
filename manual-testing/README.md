# Task 1 – Manual Testing

## Objective

Design and execute manual test cases for the product addition functionality on the ALDI US website, covering positive and negative scenarios, and document an identified defect.

## Application Under Test

- Website: https://www.aldi.us/
- Environment: Public production website
- Operating system: Windows 11
- Browser: Brave

The assignment refers to the "Add to Shopping List" functionality. On the tested storefront, the corresponding visible functionality is labeled "Add" and "View cart". Therefore, the test cases use the Shopping Cart terminology.

## Deliverables

- [Manual Test Cases and Bug Report – View online (Google Sheets)](https://docs.google.com/spreadsheets/d/1lNdMIpdCFZsUhAR8Kvm0kkMcqyv7aKas/edit?usp=sharing&ouid=100142972014107014188&rtpof=true&sd=true)
- [Manual Test Cases and Bug Report – Download Excel file](testcase_bugreport_eng.xlsx)
- [Defect Evidence](evidence/)

The Excel workbook contains two worksheets:

- Test Cases
- Bug Report

## Test Coverage and Results

| Test Case ID | Scenario | Result |
|---|---|---|
| ALD-TC-01 | Add a product with a quantity of two | Passed |
| ALD-TC-02 | Decrease the product quantity from two to one | Passed |
| ALD-TC-03 | Add a product while the browser is offline | Failed |

## Test Design Approach

The test cases cover standard user interactions and a negative scenario involving network connectivity loss.

Each test case defines its own preconditions, test steps, expected results and actual results.

Test cases are designed to be executed independently.

## Identified Defect

**Defect ID:** ALD-BUG-01

**Title:** Shopping cart incorrectly indicates successful product addition in offline mode

**Severity:** Medium

**Priority:** Medium

When a product is added while the browser is offline, the interface indicates that the operation was successful, although the product is not actually added to the shopping cart.

The cart also remains in a loading state after network connectivity is restored. Reopening the cart reveals that it is empty.

## Defect Evidence

1. [Empty cart before product addition](evidence/01-empty-cart-offline.png)
2. [Product addition in offline mode](evidence/02-add-product-offline.jpg)
3. [Cart loading in offline mode](evidence/03-cart-loading-offline.jpg)
4. [Cart loading after network reconnection](evidence/04-cart-loading-after-reconnection.jpg)
5. [Cart counter inconsistency](evidence/05-cart-counter-inconsistency.jpg)
6. [Empty cart after reopening](evidence/06-empty-cart-after-reopening.jpg)

## Reproduction Method

The offline scenario was simulated using the browser Developer Tools Network panel.

Network connectivity was restored using the No throttling setting.

## Assumptions and Limitations

No detailed business requirements or internal application specifications were available.

Expected behavior was defined based on generally accepted usability, consistency and error-handling principles.

The reported defect represents an observed issue in the public production environment.

No purchases were completed during testing.

[Back to Project Overview](../README.md)