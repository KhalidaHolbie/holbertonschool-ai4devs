# Fix Validation Report

## Bug 1 – bug1_fixed.py

- **Test Input**: `a = 10, b = 20`
- **Expected Output**: `The sum is: 30`
- **Actual Output**: `The sum is: 30`
- **Result**: PASS
- **Manual Tweaks**: Added the missing colon to the function definition.

## Bug 2 – bug2_fixed.py

- **Test Input 1**: `[]`
- **Expected Output 1**: `0`
- **Actual Output 1**: `0`
- **Test Input 2**: `[10, 20, 30]`
- **Expected Output 2**: `20`
- **Actual Output 2**: `20`
- **Result**: PASS
- **Manual Tweaks**: Added an empty-list check to prevent division by zero.

## Bug 3 – bug3_fixed.js

- **Test Input**: `price = 100, discount = 0.20`
- **Expected Output**: `80`
- **Actual Output**: `80`
- **Result**: PASS
- **Manual Tweaks**: Calculated the discount amount separately and subtracted it from the original price.

## Bug 4 – bug4_fixed.js

- **Test Input**: `items = [10, 20, 30, 40, 50], n = 3`
- **Expected Output**: `[30, 40, 50]`
- **Actual Output**: `[30, 40, 50]`
- **Result**: PASS
- **Manual Tweaks**: Corrected the loop boundary to include the final array element.

## Bug 5 – bug5_fixed.c

- **Test Input**: `a = 10, b = 15, c = 21`
- **Expected Output**: `15.33`
- **Actual Output**: `15.33`
- **Result**: PASS
- **Manual Tweaks**: Used a floating-point return type and cast the sum to `double` before division.
