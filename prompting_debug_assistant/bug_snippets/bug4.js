function getLastItems(items, n) {
    const result = [];

    const start = items.length - n;

    for (let i = start; i < items.length - 1; i++) {
        result.push(items[i]);
    }

    return result;
}

function main() {
    const numbers = [10, 20, 30, 40, 50];

    const lastThree = getLastItems(numbers, 3);

    console.log("Last three items:", lastThree);
}

main();
