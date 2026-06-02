function checkInventoryStock(productName, currentStock, requestedQuantity) {
    if (currentStock === 0) {
        return "Sorry, " + productName + " is completely Out of Stock.";
    } else if (requestedQuantity > currentStock) {
        return "Insufficient stock. Only " + currentStock + " units of " + productName + " available.";
    } else {
        let remainingStock = currentStock - requestedQuantity;
        return "Order placed successfully for " + requestedQuantity + " units. Remaining stock: " + remainingStock;
    }
}

console.log(checkInventoryStock("Laptop", 5, 3));
console.log(checkInventoryStock("Headphones", 0, 1));
console.log(checkInventoryStock("Motherboards", 3, 5));