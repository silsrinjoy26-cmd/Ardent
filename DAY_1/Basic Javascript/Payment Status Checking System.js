function checkPayment(accountBalance, purchaseAmount) {
    if (accountBalance >= purchaseAmount) {
        var remainingBalance = accountBalance - purchaseAmount;
        return "Payment Successful! Remaining balance: $" + remainingBalance;
    } 
    else if (accountBalance < purchaseAmount) {
        var shortBy = purchaseAmount - accountBalance;
        return "Transaction declined due to insufficient funds. Short by $" + shortBy;
    } 
    else {
        return "Transaction declined due to an unknown system error.";
    }
}
console.log(checkPayment(100, 40)); 
console.log(checkPayment(30, 50)); 
console.log(checkPayment(NaN, 50)); 