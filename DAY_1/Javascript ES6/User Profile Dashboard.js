const user = {
    name: "Srinjoy",
    age: 21,
    email: "silsrinjoy26@gmail.com"
};

function userProfile() {
    const { name, age, email } = user;
    return { name, age, email };
}

console.log(userProfile());