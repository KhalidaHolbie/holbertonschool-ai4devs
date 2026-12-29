# Structured Bug Reports

## Bug Report 1 – bug1.py

- **File Name**: `bug1.py`
- **Bug Summary**: The Python program could not run because the function definition contained a syntax error.
- **Root Cause**: The function `calculate_sum(a, b)` was missing a colon (`:`) at the end of its definition.
- **Resolution**:
  - **AI-generated fix**: The AI identified the missing colon and suggested adding it.
  - **Manual edits**: Added the colon after the function parameters and checked that the function could execute.
- **Lessons Learned**: Python syntax requires colons after function definitions. Small syntax mistakes can prevent an entire program from running.

## Bug Report 2 – bug2.py

- **File Name**: `bug2.py`
- **Bug Summary**: The program raised a `ZeroDivisionError` when calculating the average of an empty list.
- **Root Cause**: The function divided the sum of the numbers by the length of the list without checking whether the list was empty.
- **Resolution**:
  - **AI-generated fix**: The AI suggested checking whether the list is empty before performing the division.
  - **Manual edits**: Added an empty-list condition that returns `0` when there are no elements.
- **Lessons Learned**: Always validate input before performing mathematical operations. Testing empty collections helps prevent runtime errors.

## Bug Report 3 – bug3.js

- **File Name**: `bug3.js`
- **Bug Summary**: The program calculated an incorrect final price after applying a discount.
- **Root Cause**: The discount amount was added to the original price instead of being subtracted.
- **Resolution**:
  - **AI-generated fix**: The AI identified the incorrect arithmetic operation and suggested subtracting the discount amount.
  - **Manual edits**: Calculated the discount amount separately and subtracted it from the original price.
- **Lessons Learned**: Logical errors may not cause program crashes, so output values must be checked against expected results.

## Bug Report 4 – bug4.js

- **File Name**: `bug4.js`
- **Bug Summary**: The function failed to return the correct last `n` elements of an array.
- **Root Cause**: The loop condition stopped too early and excluded the final array element.
- **Resolution**:
  - **AI-generated fix**: The AI identified the off-by-one error and suggested correcting the loop boundary.
  - **Manual edits**: Updated the loop condition to include the final element and tested it with an array containing five elements.
- **Lessons Learned**: Loop boundaries are important. Test arrays of different lengths and verify that the first and last elements are handled correctly.

## Bug Report 5 – bug5.c

- **File Name**: `bug5.c`
- **Bug Summary**: The program returned an inaccurate average because the decimal portion of the result was lost.
- **Root Cause**: Integer division discarded the fractional part of the average.
- **Resolution**:
  - **AI-generated fix**: The AI suggested using floating-point arithmetic instead of integer division.
  - **Manual edits**: Changed the function's return type to `double` and converted the sum to `double` before dividing by three.
- **Lessons Learned**: Choosing appropriate data types is essential for accurate calculations. Use floating-point types when decimal precision is required.
