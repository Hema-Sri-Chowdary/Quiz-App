
# Testing Documentation

## Objective
To verify quiz functionality and handle invalid inputs.

## Test Cases

| Test | Scenario | Expected Result |
|---|---|---|
| TC01 | All correct answers | Full score |
| TC02 | All incorrect answers | Zero score |
| TC03 | No answers | Zero score |
| TC04 | Partially answered | Correct score |
| TC05 | Invalid option index | No score for invalid answer |

## Test Results

| Test ID | Result |
|---|---|
| TC01 | PASS |
| TC02 | PASS |
| TC03 | PASS |
| TC04 | PASS |
| TC05 | PASS |

## Failure Handling
The test function catches unexpected errors and reports
them as FAIL instead of stopping the entire test run.

## Conclusion
All five test cases passed successfully.
