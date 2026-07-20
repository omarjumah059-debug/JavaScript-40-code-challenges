function applyDiscount(price, percent = 10) {
    return price - (price * percent / 100);
}

console.log(applyDiscount(100));
console.log(applyDiscount(100, 20));