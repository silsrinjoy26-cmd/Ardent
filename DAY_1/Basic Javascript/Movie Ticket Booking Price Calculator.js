function calculateTicketPrice(age, quantity) {
    var basePrice = 500;
    var finalPricePerTicket;

    if (age < 18) {
        finalPricePerTicket = basePrice * 0.5; 
    } else if (age >= 60) {
        finalPricePerTicket = basePrice * 0.7; 
    } else {
        finalPricePerTicket = basePrice;
    }

    return finalPricePerTicket * quantity;
}

console.log("Total Booking Cost: $" + calculateTicketPrice(68, 3));
console.log("Total Booking Cost: $" + calculateTicketPrice(10, 2));
console.log("Total Booking Cost: $" + calculateTicketPrice(42, 2));