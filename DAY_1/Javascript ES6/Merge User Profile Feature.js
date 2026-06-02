const user = {
    name: "Srinjoy",
    email: "silsrinjoy26@gmail.com"
};

const extraInfo = {
    age: 21,
    city: "Chinsurah"
};

function mergeProfile() {
    return { ...user, ...extraInfo };
}
console.log(mergeProfile());