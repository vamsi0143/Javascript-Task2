//Student Attendance System

let presentStudents = [1, 2, 3, 4];
let absentStudents = [5, 6, 7, 8];

let mergeStudents = [...presentStudents, ...absentStudents];
let arr = [...mergeStudents, 9, 10, 11, 12];
console.log(arr);

//E-Commerce Cart

let mobileDetails = {
    model: "Samsung",
    ram: "12gb",
    camera: "50pixels"
};
let chargerDetails = {
    chargingSpeed: "65watts",
    Type: "C",
    capable: "Data Taransfer"
};
let merging = { ...mobileDetails, ...chargerDetails, deliveryDate: "18-May-2026" };

console.log(merging);

//Food Delivery App

function orderFood(...foodItems) {
    console.log("Total Items Orderd : " + foodItems.length)
    console.log("First Item : " + foodItems[0]);
    console.log("Last Item : " + foodItems[foodItems.length - 1]);
}

orderFood("Biriyani", "Meals", "Gobi Manchurian", "Palav", "Coke");

//Employee Salary Filter

let employees = [
    {
        name: "Vamsi",
        salary: 80000
    },
    {
        name: "Krishna",
        salary: 50000
    },
    {
        name: "Gopal",
        salary: 40000
    },
    {
        name: "Sanjay",
        salary: 75000
    }

]

let filterEmp = employees.filter(function (Employee) {
    return Employee.salary > 50000;
});
console.log(filterEmp);

//Online Game Score Board

let scores = [80, 95, 120, 70, 150];

let totalScore = scores.reduce(function (total, Score) {
    return total + Score;
}, 0);
console.log("Total of Array :" + totalScore);

