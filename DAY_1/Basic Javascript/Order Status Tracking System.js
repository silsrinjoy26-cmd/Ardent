function trackOrderStatus(statusCode) {
    switch (statusCode.toLowerCase()) {
        case 'pending':
            return "Your order has been received and is awaiting confirmation.";
        case 'processing':
            return "Your order is being packed in our warehouse.";
        case 'shipped':
            return "Your order is with the courier and on its way to you.";
        case 'delivered':
            return "Package delivered! Thank you for shopping with us.";
        case 'cancelled':
            return "This order has been cancelled and a refund has been initiated.";
        default:
            return "Unknown order status. Please contact support for assistance.";
    }
}

console.log(trackOrderStatus('shipped'));
console.log(trackOrderStatus('delivered'));