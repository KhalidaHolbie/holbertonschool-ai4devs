function getLastItems(items, n) {
    const result = [];

    for (let i = items.length - n; i < items.length; i++) {
        result.push(items[i]);
    }

    return result;
}

const numbers = [10, 20, 30, 40, 50];
console.log(getLastItems(numbers, 3));
