function calculateDiscount(price, discount) {
    const discountAmount = price * discount;
    const finalPrice = price - discountAmount;
    return finalPrice;
}

const price = 100;
const discount = 0.20;

console.log("Final price:", calculateDiscount(price, discount));
