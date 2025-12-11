function recommendProduct(age, isMember, purchaseHistory) {
    if (isMember && purchaseHistory.tech >= 5) {
        return 'High-Tech Product';
    }
    if (age >= 18 && age <= 30 && purchaseHistory.fashion >= 2) {
        return 'High-Tech Product';
    }
    const totalPurchases = purchaseHistory.tech + purchaseHistory.fashion + purchaseHistory.other;
    if (!isMember && totalPurchases >= 3) {
        return 'Fashion Product';
    }
    if (age >= 25 && age <= 40) {
        return 'Fashion Product';
    }
    return 'Generic Product';
}

console.log(recommendProduct(22, true, { tech: 6, fashion: 1, other: 2}));
console.log(recommendProduct(25, false, { tech: 1, fashion: 3, other: 1}));
console.log(recommendProduct(35, false, { tech: 0, fashion: 1, other: 3}));
console.log(recommendProduct(30, false, { tech: 0, fashion: 0, other: 0}));
console.log(recommendProduct(45, false, { tech: 0, fashion: 0, other: 1}));