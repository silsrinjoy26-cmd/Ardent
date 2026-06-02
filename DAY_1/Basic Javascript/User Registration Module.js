var registeredUsers = [];
function registerUser(name, email, password) {
    if (!name || !email || !password) {
        return "Registration failed: Missing required fields.";
    }
    var now = new Date();
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1).padStart(2, '0');
    var day = String(now.getDate()).padStart(2, '0');
    
    var hours = String(now.getHours()).padStart(2, '0');
    var minutes = String(now.getMinutes()).padStart(2, '0');
    var seconds = String(now.getSeconds()).padStart(2, '0');
    var formattedTimestamp = year + "-" + month + "-" + day + ", " + hours + ":" + minutes + ":" + seconds;

    var newUser = {
        id: registeredUsers.length + 1,
        name: name,
        email: email,
        password: password,
        registrationDate: formattedTimestamp
    };
    console.log("New user registered:", newUser);
    registeredUsers.push(newUser);
    return "User " + name + " successfully registered with ID: " + newUser.id;
}

console.log(registerUser("John Doe", "john@example.com", "securePass"));
console.log(registerUser("Jane Smith", "jane@example.com", "anotherPass"));