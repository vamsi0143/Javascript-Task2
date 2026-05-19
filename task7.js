// //API Task - User Names Uppercase

fetch("https://jsonplaceholder.typicode.com/users")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        let usernames = data.map(function (user) {
            return user.username.toUpperCase();
        })
        console.log(usernames);
    });

//API Task - Expensive Products

fetch("https://fakestoreapi.com/products")
    .then(function (response) {
        return response.json();
    })
    .then(function (data) {
        let expensiveProducts = data.filter(function (Products) {
            return Products.price > 100
        });
        console.log(expensiveProducts);
    });

//Date Concept Task - Digital Clock

let data = new Date();
let hours = data.getHours();
let minutes = data.getMinutes();
let seconds = data.getSeconds();

console.log("Current Time is  " + hours + " : " + minutes + " : " + seconds);

//String Concept Task - Username Checker

let name = " Naveen Kumar ";

console.log(name);

let t = name.trim();
console.log(t);

let uc = name.trim().toUpperCase();
console.log(uc);

let i = name.includes("KUMAR");
console.log(i);

//Array Concept Task - Student Rank System

let arr = [450, 300, 700, 200, 900];

let num1 = arr.sort((a, b) => a - b); //Ascending
console.log(num1);
let num2 = arr.sort((a, b) => b - a); //Descending
console.log(num2);

let res = arr.slice(0, 3);
console.log(res);


