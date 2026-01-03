
let users = [];


let names = ["Ali", "Ahmed", "Sara", "Ayesha", "Hassan", "Usman", "Fatima", "Zain"];
let countries = ["Pakistan", "India", "UAE", "UK", "USA"];


for (let i = 0; i < 100; i++) {
    let user = {
        fullName: names[Math.floor(Math.random() * names.length)],
        age: Math.floor(Math.random() * 60) + 1, 
        country: countries[Math.floor(Math.random() * countries.length)]
    };

    users.push(user);
}

let adults = users.filter(function (user) {
    return user.age >= 18;
});

console.log("All Users:", users);
console.log("Adults (18+):", adults);
