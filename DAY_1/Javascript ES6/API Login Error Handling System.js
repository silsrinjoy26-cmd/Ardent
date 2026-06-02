async function login(email, password) {
    try {
        if (email === "admin@gmail.com" && password === "12345") {
            return await "Login Successful"; 
        }

        throw new Error("Invalid Credentials");
    } catch (error) {
        return await error.message;
    }
}

async function test() {
    const status = await login("admin@gmail.com", "12345");
    const status1 = await login("admin@gmail.com", "1234");
    console.log(status);
    console.log(status1);
}
test();