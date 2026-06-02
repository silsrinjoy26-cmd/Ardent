const shoppingCart = [
    { item: "Socks", price: 12, qty: 2 },
    { item: "Shoes", price: 80, qty: 1 },
    { item: "T-Shirt", price: 22, qty: 3 },
    { item: "Trousers", price: 45, qty: 2 }
];

const orderTotal = shoppingCart.reduce((accumulator, currentItem) =>
    accumulator + (currentItem.price * currentItem.qty), 0);

console.log(`Final Checkout Price: $${orderTotal}`);