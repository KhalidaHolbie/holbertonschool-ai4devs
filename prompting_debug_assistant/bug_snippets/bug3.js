function calculateDiscount(price, discount) {
    const discountAmount = price * discount;
    const finalPrice = price + discountAmount;

    return finalPrice;
}

function main() {
    const productPrice = 100;
    const discountRate = 0.20;

    const result = calculateDiscount(
        productPrice,
        discountRate
    );

    console.log("Final price:", result);
}

main();
