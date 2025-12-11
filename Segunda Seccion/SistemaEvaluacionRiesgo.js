function evaluateRisk(income, hasLoans, latePayments, isStudent) {
    if (income < 20000 && latePayments > 3) {
        return 'High';
    }
    if (hasLoans && isStudent) {
        return 'High';
    }
    if (income >= 20000 && income <= 50000 && latePayments <= 2){
        return 'Moderate';
    }
    if (hasLoans && !isStudent) {
        return 'Moderate';
    }
    return 'Low';
}

console.log(evaluateRisk(15000, true, 4, true));
console.log(evaluateRisk(30000, true, 4, true));
console.log(evaluateRisk(25000, false, 1, false));
console.log(evaluateRisk(40000, true, 2, false));
console.log(evaluateRisk(60000, false, 0, false));