# AI Debug Log

## Bug 1 – bug1.py

**AI Diagnosis:** The function definition `def calculate_sum(a, b)` is missing a colon at the end. Python requires a colon after a function definition.

**Suggested Fix:** Add a colon:
```python
def calculate_sum(a, b):
```

**Alternative Fixes Tested:** None.

**Result:** The syntax error should be resolved after adding the colon. Testing is still required.

## Bug 2 – bug2.py

**AI Diagnosis:** The code attempts to calculate the average of an empty list. This causes a `ZeroDivisionError` because the number of elements is zero.

**Suggested Fix:** Check whether the list is empty before calculating the average:
```python
if len(numbers) == 0:
    return 0
```

**Alternative Fixes Tested:** None.

**Result:** The function should avoid division by zero. Test with both an empty list and a list containing numbers.

## Bug 3 – bug3.js

**AI Diagnosis:** The discount amount is added to the original price instead of being subtracted. This produces an incorrect final price.

**Suggested Fix:** Subtract the discount:
```javascript
let finalPrice = price - discount;
```

**Alternative Fixes Tested:** None.

**Result:** The final price calculation should be correct after the change. Testing is still required.

## Bug 4 – bug4.js

**AI Diagnosis:** The loop condition stops too early, causing the last element to be excluded from the returned array.

**Suggested Fix:** Adjust the loop condition so it includes the final element. For example, change `<` to `<=` if the loop's indexing requires it.

**Alternative Fixes Tested:** None.

**Result:** The function should include the expected final element after correcting the loop boundary. Testing is still required.

## Bug 5 – bug5.c

**AI Diagnosis:** The program uses integer division when calculating the average. This discards the decimal portion of the result.

**Suggested Fix:** Convert one operand to a floating-point type:
```c
return (double)(a + b + c) / 3;
```

**Alternative Fixes Tested:** None.

**Result:** The calculation should preserve decimal precision. Testing is still required.
