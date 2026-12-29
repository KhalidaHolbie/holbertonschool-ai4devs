def calculate_average(numbers):
    if len(numbers) == 0:
        return 0

    return sum(numbers) / len(numbers)


def main():
    scores = []
    average = calculate_average(scores)
    print("Average:", average)


if __name__ == "__main__":
    main()
