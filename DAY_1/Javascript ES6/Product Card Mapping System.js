const products = [
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Headphones", price: 3000 }
];

function productCards() {
    return products.map(product => ({
        id: product.id,
        name: product.name,
        price: product.price
    }));
}

// Call the function and print the returned array to the console
console.log(productCards());