# Bug Snippets – Debugging Assistant Dataset

## Bug 1 – bug1.py

**Intended Behavior:** Calculate the sum of two numbers and display the result.

**Issue Type:** Syntax error.

**Notes:** The function definition is missing a colon after its parameters. Python raises a SyntaxError before executing the program.

## Bug 2 – bug2.py

**Intended Behavior:** Calculate and display the average of a list of numbers.

**Issue Type:** Runtime exception.

**Notes:** The program attempts to divide by zero because the input list is empty. This causes a ZeroDivisionError.

## Bug 3 – bug3.js

**Intended Behavior:** Calculate the final product price after applying a discount.

**Issue Type:** Logical error.

**Notes:** The program adds the discount amount to the original price instead of subtracting it, producing an incorrect result.

## Bug 4 – bug4.js

**Intended Behavior:** Return the last n elements of an array.

**Issue Type:** Off-by-one error.

**Notes:** The loop condition stops one position too early, excluding the last element of the array.

## Bug 5 – bug5.c

**Intended Behavior:** Calculate the average of three numbers, including decimal values when necessary.

**Issue Type:** Misuse of data types.

**Notes:** The program uses integer division, which removes the decimal portion of the result. Floating-point types should be used to preserve precision.
