def calculate_average(numbers):
    total = sum(numbers)
    count = len(numbers)

    average = total / count

    return average

def main():
    scores = []

    print("Calculating average...")

    result = calculate_average(scores)

    print("Average:", result)

if __name__ == "__main__":
    main()
