async function runSystem(userId) {
    console.log("Fetching profile sync details...");

    await new Promise(resolve => setTimeout(resolve, 1000));

    const data = { id: userId, name: "Srinjoy", email: "silsrinjoy26@gmail.com" };

    console.log("Data received:", data);
}

runSystem(1);