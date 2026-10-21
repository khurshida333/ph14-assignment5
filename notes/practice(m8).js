// let price1 = 10;
// let price2 = 100;

// let isequal = price1 == price2; 
// let isidential = price1 === price2;
// let isinequal = price1 != price2; 
// let isnotdential = price1 !== price2;
// let isgreater = price1 > price2;
// let isless = price1 < price2;
// let isgreater_or_equal = price1 >= price2;
// let isless_or_equal = price1 <= price2;

// console.log(isequal);
// console.log(isidential);
// console.log(isinequal);
// console.log(isnotdential);
// console.log(isgreater);
// console.log(isless);
// console.log(isgreater_or_equal);
// console.log(isless_or_equal);



// let num1 = '10';
// let num2 = 10;

// let isequal = num1 == num2; 
// let isidential = num1 === num2;


// console.log(isequal);
// console.log(isidential);


// let isRaining = true;

// if (isRaining == true) {
// console.log("Take an umbrella.");
// }

// let stock = 0;
// if (stock == 0) {
//     console.log("Out of stock.");
// }

// let num = -2;

// if(num > 0) {
//     console.log("Num: Positive");
// }
// else if (num < 0) {
//     console.log("Num: Negative");
// }
// else {
//     console.log("Num: Zero");
// }


// let year = 1999;

// if((year % 4 ==0 && year % 100 != 0) || year % 400 == 0){
//     console.log("Leap Year");
// }
// else{
//     console.log("Not a Leap Year");
// }         

// let speed = 100;

// if(speed > 80) {
//     console.log("Overspeeding");
// }
// else{
//     console.log("Normal Speed");
// }

// let age = 20;
// let hasTicket = true;

// if(age > 18 && hasTicket == true) {
//     console.log("Entry allowed");
// }

// let isWeekend = true;
// let isHoliday = true;

// if(isWeekend == true || isHoliday == true) {
//     console.log("No work today.");
// }

// let username = "admin";
// let password = "admin123";

// if(username == "admin" && password == "admin123") {
//     console.log("Login successful");
// }


//A+, A, -A, B, C, D, F
// let marks = 55;

// if(marks >= 80) {
//     console.log("Grade: A+");
// }
// else if(marks >= 70 && marks < 80) {
//     console.log("Grade: A");
// }
// else if(marks >= 60 && marks < 70) {
//     console.log("Grade: -A");
// }
// else if(marks >= 50 && marks < 60) {
//     console.log("Grade: B");
// }
// else if(marks >= 40 && marks < 50) {
//     console.log("Grade: C");
// }   
// else if(marks >= 33 && marks < 40) {
//     console.log("Grade: D");
// }   
// else if(marks < 33) {
//     console.log("Grade: F");
// }

// let weight = 76; // in kg
// let height = 1.5748; // in meters

// let bmi = weight / (height * height);
// console.log("BMI: " + bmi.toFixed(2));

// if(bmi < 18.5) {
//     console.log("Underweight");
// }
// else if (bmi >= 18.5 && bmi < 24.9) {
//     console.log("Healthy weight");
// }
// else if (bmi >= 25 && bmi < 29.9) {
//     console.log("Overweight");
// }
// else if (bmi >= 30) {
//     console.log("Obese");
// }


// let month= 8;

// if(month == 12|| month == 1 || month == 2 ) {
//     console.log("Winter");

// }
// else if(month == 3 || month == 4 || month == 5 ) {
//     console.log("Spring");
// }
// else if(month == 6 || month == 7 || month == 8 ) {
//     console.log("Summer");
// }
// else if(month == 9 || month == 10 || month == 11 ) {
//     console.log("Autumn");
// }


// let age=20;
// let hasID=true;

// if(age>=18 && hasID==true){
//     console.log("eligible for voting");
// }

// let isLoggedIn = true;

// let isAdmin = false;


// if(isLoggedIn == true) {
//     if(isAdmin == true) {
//         console.log("Admin Dashboard");
//     }
//     else {
//         console.log("User Dashboard");
//     }
// }
// else{
//     console.log("Please Login.");
// }


//variable = (condition) ? expressionTrue : expressionFalse;
// let price = 100;

// let isTenPercentDiscount = true;

// let output = (isTenPercentDiscount == true) ? price-(price * 0.1) : price;
// console.log("Output: " + output);



// let num = 10;
// while (num > 0) console.log(num--);


// for(let i=0; i<5; i++){

//       console.log("Hello");
// }

// for (let i = 0; i < 5; i++) console.log("Hello");

// for(let i=1; i<=10; i++){
//        console.log(i);
// }
 
// let i=0;
// while(i<7){
// console.log("Loop চলছে");
// i++;
// }

// let i = 0; while (i++ < 7) console.log("Loop চলছে");


let theNum = 7;
for (let i = 1; i <= 10; i++) {
    console.log(`${theNum} x ${i} = ${theNum * i}`);
}
