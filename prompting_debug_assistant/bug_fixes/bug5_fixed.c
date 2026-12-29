#include <stdio.h>

double calculate_average(int a, int b, int c) {
    return (double)(a + b + c) / 3;
}

int main(void) {
    int a = 10;
    int b = 15;
    int c = 21;

    printf("Average: %.2f\n", calculate_average(a, b, c));

    return 0;
}
