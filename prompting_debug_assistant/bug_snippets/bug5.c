#include <stdio.h>

int calculate_average(int a, int b, int c) {
    int total = a + b + c;

    int average = total / 3;

    return average;
}

int main() {
    int first = 10;
    int second = 15;
    int third = 21;

    int result = calculate_average(first, second, third);

    printf("Average: %d\n", result);

    return 0;
}
