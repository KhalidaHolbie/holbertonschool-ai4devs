
## Bug 1 – bug1.py

**Intended Behavior**: Calculate the sum of two numbers and display the result.

**Issue Type**: Syntax error.

**Notes**: The function definition is missing a colon after its parameters, causing a SyntaxError.

## Bug 2 – bug2.py

**Intended Behavior**: Calculate and return the average of a list of numbers.

**Issue Type**: Runtime exception.

**Notes**: The function attempts to divide by zero when the input list is empty, causing a ZeroDivisionError.

## Bug 3 – bug3.js

**Intended Behavior**: Calculate the final price of a product after applying a discount.

**Issue Type**: Logical error.

**Notes**: The code adds the discount amount instead of subtracting it from the original price.

## Bug 4 – bug4.js

**Intended Behavior**: Return the last n elements of an array.

**Issue Type**: Off-by-one error.

**Notes**: The loop condition stops one position too early and excludes the last element of the array.

## Bug 5 – bug5.c

**Intended Behavior**: Calculate the average of three numbers while preserving decimal precision.

**Issue Type**: Misuse of data types.

**Notes**: The function uses integer division, which discards the decimal portion of the average. Floating-point types should be used instead.
