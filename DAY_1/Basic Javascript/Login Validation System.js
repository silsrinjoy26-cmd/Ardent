function validateLogin(username, password) {
    const correctUsername = "admin";
    const correctPassword = "Password123";

    if (!username || !password) {
        return "Error: Username and password cannot be empty.";
    }

    if (username === correctUsername && password === correctPassword) {
        return "Login successful! Welcome to the dashboard.";
    } else {
        return "Invalid credentials. Please try again.";
    }
}

console.log(validateLogin("admin", "Password123")); // Success
console.log(validateLogin("user", "wrongpass"));    // Invalid